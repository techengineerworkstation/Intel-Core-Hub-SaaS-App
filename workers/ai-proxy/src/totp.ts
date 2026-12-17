/**
 * TOTP (RFC 6238) — the algorithm behind Google Authenticator, Authy,
 * 1Password etc.
 *
 * Secrets are generated and verified inside this Worker and stored in KV,
 * so the shared secret never touches the browser bundle or localStorage.
 *
 *   POST /mfa/totp/setup     { accessToken }        → { secret, otpauth }
 *   POST /mfa/totp/verify    { accessToken, code }  → { verified }
 *   POST /mfa/totp/disable   { accessToken, code }  → { disabled }
 *   POST /mfa/status         { accessToken }         → { email, totp }
 */

import type { Env } from './ai'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567' // RFC 4648 base32, no padding
const SECRET_BYTES = 20 // 160-bit secret, standard for authenticator apps
const STEP_SECONDS = 30
const DIGITS = 6
const WINDOW = 1 // accept the previous/current/next step to absorb clock drift

const totpKey = (userId: string) => `mfa:totp:${userId}`

/* ----------------------------- base32 helpers ---------------------------- */

function base32Encode(bytes: Uint8Array): string {
  let bits = 0
  let value = 0
  let output = ''

  for (const byte of bytes) {
    value = (value << 8) | byte
    bits += 8
    while (bits >= 5) {
      output += ALPHABET[(value >>> (bits - 5)) & 31]
      bits -= 5
    }
  }
  if (bits > 0) output += ALPHABET[(value << (5 - bits)) & 31]
  return output
}

function base32Decode(input: string): Uint8Array {
  const clean = input.replace(/=+$/g, '').toUpperCase().replace(/\s/g, '')
  const bytes: number[] = []
  let bits = 0
  let value = 0

  for (const char of clean) {
    const index = ALPHABET.indexOf(char)
    if (index === -1) continue
    value = (value << 5) | index
    bits += 5
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 255)
      bits -= 8
    }
  }
  return new Uint8Array(bytes)
}

/* ------------------------------- TOTP core -------------------------------- */

async function hotp(secret: Uint8Array, counter: number): Promise<string> {
  const buffer = new ArrayBuffer(8)
  const view = new DataView(buffer)
  // High 32 bits first — counters stay well below 2^53 for the next century.
  view.setUint32(0, Math.floor(counter / 2 ** 32))
  view.setUint32(4, counter >>> 0)

  const key = await crypto.subtle.importKey(
    'raw',
    secret as unknown as BufferSource,
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign'],
  )
  const digest = new Uint8Array(await crypto.subtle.sign('HMAC', key, buffer))

  const offset = digest[digest.length - 1] & 0x0f
  const binary =
    ((digest[offset] & 0x7f) << 24) |
    ((digest[offset + 1] & 0xff) << 16) |
    ((digest[offset + 2] & 0xff) << 8) |
    (digest[offset + 3] & 0xff)

  return String(binary % 10 ** DIGITS).padStart(DIGITS, '0')
}

async function verifyTotp(secretB32: string, token: string): Promise<boolean> {
  const secret = base32Decode(secretB32)
  if (secret.length < 16) return false

  const submitted = token.replace(/\D/g, '')
  if (submitted.length !== DIGITS) return false

  const counter = Math.floor(Date.now() / 1000 / STEP_SECONDS)

  for (let offset = -WINDOW; offset <= WINDOW; offset += 1) {
    const expected = await hotp(secret, counter + offset)
    // Constant-time comparison.
    let diff = 0
    for (let i = 0; i < DIGITS; i += 1) {
      diff |= expected.charCodeAt(i) ^ submitted.charCodeAt(i)
    }
    if (diff === 0) return true
  }
  return false
}

/* ------------------------------ Worker routes ----------------------------- */

export interface TotpStatus {
  email: boolean
  totp: boolean
}

async function resolveUserId(env: Env, accessToken: string): Promise<string | null> {
  if (!env.SUPABASE_URL || !accessToken) return null
  try {
    const response = await fetch(`${env.SUPABASE_URL.replace(/\/+$/, '')}/auth/v1/user`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        apikey: env.SUPABASE_PUBLISHABLE_KEY || '',
      },
    })
    if (!response.ok) return null
    const data = (await response.json()) as { id?: string }
    return data.id || null
  } catch {
    return null
  }
}

/** Whether this account must pass a second factor before entering the app. */
export async function mfaStatus(env: Env, accessToken: string): Promise<TotpStatus | null> {
  const userId = await resolveUserId(env, accessToken)
  if (!userId) return null

  const totp = await env.MFA_KV.get(totpKey(userId))
  // Email codes are always offered as a second factor for registered accounts.
  return { email: true, totp: Boolean(totp) }
}

export interface TotpSetupResult {
  ok: boolean
  secret?: string
  otpauth?: string
  error?: string
}

/** Generates a fresh shared secret for the account (overwrites any previous). */
export async function totpSetup(
  env: Env,
  accessToken: string,
  accountEmail: string,
): Promise<TotpSetupResult> {
  const userId = await resolveUserId(env, accessToken)
  if (!userId) return { ok: false, error: 'Your session could not be verified.' }

  const bytes = new Uint8Array(SECRET_BYTES)
  crypto.getRandomValues(bytes)
  const secret = base32Encode(bytes)

  // Stored unverified first — it only becomes active after a successful check.
  await env.MFA_KV.put(totpKey(userId), JSON.stringify({ secret, verified: false }), {
    expirationTtl: 600, // 10 minutes to complete enrolment
  })

  const label = encodeURIComponent(`IntelCore (${accountEmail || 'account'})`)
  const otpauth = `otpauth://totp/${label}?secret=${secret}&issuer=${encodeURIComponent(
    'IntelCore',
  )}&algorithm=SHA1&digits=${DIGITS}&period=${STEP_SECONDS}`

  return { ok: true, secret, otpauth }
}

export interface TotpVerifyResult {
  ok: boolean
  verified?: boolean
  error?: string
}

/** Confirms the enrolment code (setup) or re-checks an already-active secret. */
export async function totpVerify(
  env: Env,
  accessToken: string,
  code: string,
  forSetup: boolean,
): Promise<TotpVerifyResult> {
  const userId = await resolveUserId(env, accessToken)
  if (!userId) return { ok: false, verified: false, error: 'Your session could not be verified.' }

  const raw = await env.MFA_KV.get(totpKey(userId))
  if (!raw) {
    return { ok: false, verified: false, error: 'Authenticator is not set up for this account.' }
  }

  let record: { secret: string; verified?: boolean }
  try {
    record = JSON.parse(raw) as { secret: string; verified?: boolean }
  } catch {
    return { ok: false, verified: false, error: 'Stored authenticator data was invalid.' }
  }

  const valid = await verifyTotp(record.secret, code)
  if (!valid) {
    return { ok: false, verified: false, error: 'That code is incorrect or has expired.' }
  }

  if (forSetup) {
    if (record.verified) return { ok: true, verified: true }
    // Promotion: no TTL now that the user proved possession.
    await env.MFA_KV.put(totpKey(userId), JSON.stringify({ secret: record.secret, verified: true }))
    return { ok: true, verified: true }
  }

  if (!record.verified) {
    return { ok: false, verified: false, error: 'Finish setting up the authenticator first.' }
  }
  return { ok: true, verified: true }
}

/** Turns authenticator protection off (requires a valid current code). */
export async function totpDisable(
  env: Env,
  accessToken: string,
  code: string,
): Promise<TotpVerifyResult> {
  const userId = await resolveUserId(env, accessToken)
  if (!userId) return { ok: false, error: 'Your session could not be verified.' }

  const raw = await env.MFA_KV.get(totpKey(userId))
  if (!raw) return { ok: false, error: 'Authenticator is not set up for this account.' }

  let record: { secret: string; verified?: boolean }
  try {
    record = JSON.parse(raw) as { secret: string; verified?: boolean }
  } catch {
    return { ok: false, error: 'Stored authenticator data was invalid.' }
  }

  const valid = await verifyTotp(record.secret, code)
  if (!valid) return { ok: false, error: 'That code is incorrect or has expired.' }

  await env.MFA_KV.delete(totpKey(userId))
  return { ok: true, disabled: true }
}
