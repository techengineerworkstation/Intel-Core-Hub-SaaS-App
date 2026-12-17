/**
 * Email one-time-code (OTP) for multi-factor authentication.
 *
 * The six-digit code is generated here, stored as a SHA-256 hash in Workers KV
 * with a short TTL, and emailed through Resend. The plaintext code never
 * leaves this Worker and is never visible to the client, so possession of the
 * password alone is not enough to sign in.
 *
 *   POST /mfa/email/send    { accessToken }
 *   POST /mfa/email/verify  { accessToken, code }
 */

import type { Env } from './ai'
import { sendEmail, mfaCodeEmailHtml } from './email'

const CODE_TTL_SECONDS = 300 // 5 minutes
const MAX_ATTEMPTS = 5
const SEND_WINDOW_SECONDS = 900 // 15 minutes
const MAX_SENDS_PER_WINDOW = 3

export interface ResolvedUser {
  id: string
  email: string
}

/** Resolves the caller from their Supabase access token. */
async function resolveUser(env: Env, accessToken: string): Promise<ResolvedUser | null> {
  if (!env.SUPABASE_URL || !accessToken) return null

  try {
    const response = await fetch(`${env.SUPABASE_URL.replace(/\/+$/, '')}/auth/v1/user`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: env.SUPABASE_PUBLISHABLE_KEY || '',
      },
    })
    if (!response.ok) return null

    const data = (await response.json()) as { id?: string; email?: string }
    if (!data.id || !data.email) return null
    return { id: data.id, email: data.email }
  } catch {
    return null
  }
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

function randomCode(): string {
  const bytes = new Uint8Array(6)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b % 10).join('')
}

/** Constant-time-ish comparison of two equal-length hex strings. */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

interface CodeRecord {
  hash: string
  attempts: number
  issuedAt: number
}

const codeKey = (userId: string) => `mfa:code:${userId}`
const sendKey = (userId: string) => `mfa:sent:${userId}`

export interface MfaSendResult {
  ok: boolean
  error?: string
}

export async function sendMfaCode(env: Env, accessToken: string): Promise<MfaSendResult> {
  const user = await resolveUser(env, accessToken)
  if (!user) return { ok: false, error: 'Your session could not be verified. Please sign in again.' }

  // Throttle sends so the endpoint cannot be used to spam an inbox.
  const sends = Number((await env.MFA_KV.get(sendKey(user.id))) || '0')
  if (sends >= MAX_SENDS_PER_WINDOW) {
    return { ok: false, error: 'Too many code requests. Please wait 15 minutes and try again.' }
  }

  const code = randomCode()
  const record: CodeRecord = {
    hash: await sha256Hex(`${code}:${user.id}`),
    attempts: 0,
    issuedAt: Date.now(),
  }

  await env.MFA_KV.put(codeKey(user.id), JSON.stringify(record), {
    expirationTtl: CODE_TTL_SECONDS,
  })
  await env.MFA_KV.put(sendKey(user.id), String(sends + 1), {
    expirationTtl: SEND_WINDOW_SECONDS,
  })

  const result = await sendEmail(env, {
    to: user.email,
    subject: `${code} is your IntelCore sign-in code`,
    html: mfaCodeEmailHtml(code, CODE_TTL_SECONDS / 60),
    text: `Your IntelCore sign-in code is ${code}. It expires in 5 minutes.`,
    tag: 'mfa',
  })

  if (!result.ok) {
    return { ok: false, error: 'We could not email your code. Please try again shortly.' }
  }

  return { ok: true }
}

export interface MfaVerifyResult {
  ok: boolean
  verified?: boolean
  error?: string
}

export async function verifyMfaCode(
  env: Env,
  accessToken: string,
  code: string,
): Promise<MfaVerifyResult> {
  const user = await resolveUser(env, accessToken)
  if (!user) {
    return { ok: false, verified: false, error: 'Your session could not be verified.' }
  }

  const raw = await env.MFA_KV.get(codeKey(user.id))
  if (!raw) {
    return { ok: false, verified: false, error: 'That code has expired. Please request a new one.' }
  }

  let record: CodeRecord
  try {
    record = JSON.parse(raw) as CodeRecord
  } catch {
    await env.MFA_KV.delete(codeKey(user.id))
    return { ok: false, verified: false, error: 'That code is no longer valid.' }
  }

  record.attempts += 1

  if (record.attempts > MAX_ATTEMPTS) {
    await env.MFA_KV.delete(codeKey(user.id))
    return {
      ok: false,
      verified: false,
      error: 'Too many incorrect attempts. Please request a new code.',
    }
  }

  const submitted = String(code || '').replace(/\D/g, '')
  const expected = await sha256Hex(`${submitted}:${user.id}`)

  if (!safeEqual(expected, record.hash)) {
    // Persist the attempt count against the existing TTL.
    const remaining = Math.max(
      1,
      Math.round((record.issuedAt + CODE_TTL_SECONDS * 1000 - Date.now()) / 1000),
    )
    await env.MFA_KV.put(codeKey(user.id), JSON.stringify(record), {
      expirationTtl: remaining,
    })
    const left = MAX_ATTEMPTS - record.attempts
    return {
      ok: false,
      verified: false,
      error:
        left > 0
          ? `Incorrect code. ${left} attempt${left === 1 ? '' : 's'} remaining.`
          : 'Too many incorrect attempts. Please request a new code.',
    }
  }

  await env.MFA_KV.delete(codeKey(user.id))
  return { ok: true, verified: true }
}
