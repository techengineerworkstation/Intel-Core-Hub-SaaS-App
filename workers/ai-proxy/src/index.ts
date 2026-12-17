/**
 * IntelCore edge API
 *
 * A single Cloudflare Worker that keeps server credentials off the browser:
 *
 *   POST /                OpenAI-compatible chat completions (Workers AI)
 *   POST /email           Contact form → Resend → contact@intelcorehub.sbs
 *   POST /composio/link   Creates a Composio connection URL (Slack OAuth)
 *   POST /mfa/email/send  Emails a one-time login code
 *   POST /mfa/email/verify Validates the one-time login code
 *   GET  /healthz         Liveness probe
 *
 * Cross-cutting: CORS allowlist, per-IP rate limiting, strict response
 * security headers, and request-size caps.
 */

import { type Env, handleChat } from './ai'
import { sendEmail, contactEmailHtml, type ContactSubmission } from './email'
import { createConnectionLink } from './composio'
import { sendMfaCode, verifyMfaCode } from './mfa'
import {
  mfaStatus,
  totpSetup,
  totpVerify,
  totpDisable,
} from './totp'
import { rateLimit, clientIp } from './rateLimit'

export type { Env }

const MAX_BODY_BYTES = 96 * 1024

/** Headers applied to every response to harden the browser surface. */
const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-DNS-Prefetch-Control': 'off',
  'Content-Security-Policy':
    "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
}

function corsHeaders(env: Env, request: Request): Record<string, string> {
  const origin = request.headers.get('Origin') || ''
  const allowed = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const allowOrigin = allowed.includes(origin) ? origin : allowed[0] || '*'

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
    ...SECURITY_HEADERS,
  }
}

function json(body: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  })
}

/** Reads and size-checks the JSON body. */
async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  const declared = Number(request.headers.get('Content-Length') || 0)
  if (declared > MAX_BODY_BYTES) return null

  const text = await request.text()
  if (text.length > MAX_BODY_BYTES) return null

  try {
    const parsed = JSON.parse(text)
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)

const EMAIL_SUBJECTS = new Set([
  'general',
  'sales',
  'support',
  'partnership',
  'careers',
  'press',
  'other',
])

function validateContact(body: Record<string, unknown>): ContactSubmission | string {
  const name = String(body.name || '').trim().slice(0, 120)
  const email = String(body.email || '').trim().slice(0, 200)
  const company = String(body.company || '').trim().slice(0, 160)
  const phone = String(body.phone || '').trim().slice(0, 60)
  const subjectKey = String(body.subject || 'general').trim().slice(0, 40)
  const message = String(body.message || '').trim().slice(0, 5000)
  const honeypot = String(body.website || '').trim()

  // Bots fill hidden fields; accept silently so they learn nothing.
  if (honeypot) return 'BOT'
  if (name.length < 2) return 'Please enter your name.'
  if (!isEmail(email)) return 'Please enter a valid email address.'
  if (message.length < 10) return 'Please tell us a little more (at least 10 characters).'

  return {
    name,
    email,
    company,
    phone,
    subject: EMAIL_SUBJECTS.has(subjectKey) ? subjectKey : 'other',
    message,
  }
}

const SUBJECT_LABELS: Record<string, string> = {
  general: 'General Inquiry',
  sales: 'Sales & Pricing',
  support: 'Technical Support',
  partnership: 'Partnership Opportunities',
  careers: 'Careers',
  press: 'Press & Media',
  other: 'Other',
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const cors = corsHeaders(env, request)
    const url = new URL(request.url)
    const path = url.pathname.replace(/\/+$/, '') || '/'
    const ip = clientIp(request)

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors })
    }

    if (path === '/healthz') {
      return json({ ok: true, ts: Date.now() }, 200, cors)
    }

    if (request.method !== 'POST') {
      return json({ error: { message: 'Method not allowed' } }, 405, cors)
    }

    const body = await readJson(request)
    if (!body) {
      return json({ error: { message: 'Invalid or oversized request body' } }, 400, cors)
    }

    /* ------------------------------ AI chat ------------------------------ */
    if (path === '/') {
      const chat = rateLimit(`chat:${ip}`, 40, 60_000)
      if (!chat.allowed) {
        return json({ error: { message: 'Too many requests. Please slow down.' } }, 429, {
          ...cors,
          'Retry-After': String(Math.ceil((chat.resetAt - Date.now()) / 1000)),
        })
      }
      return handleChat(body, env, cors)
    }

    /* --------------------------- Contact form ---------------------------- */
    if (path === '/email') {
      const limit = rateLimit(`email:${ip}`, 5, 600_000)
      if (!limit.allowed) {
        return json(
          { error: { message: 'Too many messages sent. Please try again in a few minutes.' } },
          429,
          { ...cors, 'Retry-After': String(Math.ceil((limit.resetAt - Date.now()) / 1000)) },
        )
      }

      const submission = validateContact(body)
      if (submission === 'BOT') return json({ ok: true }, 200, cors)
      if (typeof submission === 'string') {
        return json({ error: { message: submission } }, 422, cors)
      }

      const result = await sendEmail(env, {
        to: env.CONTACT_TO_EMAIL || 'contact@intelcorehub.sbs',
        subject: `[IntelCore] ${SUBJECT_LABELS[submission.subject] || 'Contact'} — ${submission.name}`,
        html: contactEmailHtml(submission),
        text: [
          `Name: ${submission.name}`,
          `Email: ${submission.email}`,
          `Company: ${submission.company || '-'}`,
          `Phone: ${submission.phone || '-'}`,
          `Subject: ${submission.subject}`,
          '',
          submission.message,
        ].join('\n'),
        replyTo: submission.email,
        tag: 'contact-form',
      })

      if (!result.ok) {
        // Do not leak provider internals to the browser.
        console.error('contact email failed:', result.error)
        return json(
          { error: { message: 'We could not send your message right now. Please email us directly.' } },
          502,
          cors,
        )
      }

      return json({ ok: true }, 200, cors)
    }

    /* --------------------- Integrations (Composio) ----------------------- */
    if (path === '/composio/link') {
      const limit = rateLimit(`composio:${ip}`, 15, 60_000)
      if (!limit.allowed) {
        return json({ error: { message: 'Too many requests.' } }, 429, cors)
      }

      const result = await createConnectionLink(
        env,
        String(body.toolkit || '').toLowerCase(),
        String(body.userId || ''),
        body.redirectUrl ? String(body.redirectUrl) : undefined,
      )

      if (!result.ok) {
        return json({ error: { message: result.error || 'Could not start the connection.' } }, 502, cors)
      }
      return json({ url: result.url }, 200, cors)
    }

    /* ------------------------------- MFA --------------------------------- */
    if (path === '/mfa/email/send') {
      const accessToken = String(body.accessToken || '')
      const limit = rateLimit(`mfa-send:${ip}`, 6, 600_000)
      if (!limit.allowed) {
        return json(
          { error: { message: 'Too many attempts. Please wait a few minutes.' } },
          429,
          { ...cors, 'Retry-After': String(Math.ceil((limit.resetAt - Date.now()) / 1000)) },
        )
      }

      const result = await sendMfaCode(env, accessToken)
      if (!result.ok) return json({ error: { message: result.error } }, 400, cors)
      return json({ ok: true }, 200, cors)
    }

    if (path === '/mfa/email/verify') {
      const accessToken = String(body.accessToken || '')
      const code = String(body.code || '')
      const limit = rateLimit(`mfa-verify:${ip}`, 30, 300_000)
      if (!limit.allowed) {
        return json({ error: { message: 'Too many attempts. Please wait a few minutes.' } }, 429, cors)
      }

      const result = await verifyMfaCode(env, accessToken, code)
      if (!result.ok) {
        return json({ error: { message: result.error }, verified: false }, 400, cors)
      }
      return json({ ok: true, verified: true }, 200, cors)
    }

    /* --------------------------- TOTP (Authenticator) -------------------- */
    if (path === '/mfa/status') {
      const status = await mfaStatus(env, String(body.accessToken || ''))
      if (!status) return json({ error: { message: 'Session not recognised.' } }, 401, cors)
      return json(status, 200, cors)
    }

    if (path === '/mfa/totp/setup') {
      const limit = rateLimit(`totp-setup:${ip}`, 10, 600_000)
      if (!limit.allowed) {
        return json({ error: { message: 'Too many attempts. Please try again later.' } }, 429, cors)
      }

      const result = await totpSetup(
        env,
        String(body.accessToken || ''),
        String(body.email || ''),
      )
      if (!result.ok) return json({ error: { message: result.error } }, 400, cors)
      return json({ secret: result.secret, otpauth: result.otpauth }, 200, cors)
    }

    if (path === '/mfa/totp/verify') {
      const limit = rateLimit(`totp-verify:${ip}`, 30, 300_000)
      if (!limit.allowed) {
        return json({ error: { message: 'Too many attempts. Please wait a few minutes.' } }, 429, cors)
      }

      const result = await totpVerify(
        env,
        String(body.accessToken || ''),
        String(body.code || ''),
        true,
      )
      if (!result.ok) {
        return json({ error: { message: result.error }, verified: false }, 400, cors)
      }
      return json({ ok: true, verified: true }, 200, cors)
    }

    if (path === '/mfa/totp/challenge') {
      const limit = rateLimit(`totp-challenge:${ip}`, 30, 300_000)
      if (!limit.allowed) {
        return json({ error: { message: 'Too many attempts. Please wait a few minutes.' } }, 429, cors)
      }

      const result = await totpVerify(
        env,
        String(body.accessToken || ''),
        String(body.code || ''),
        false,
      )
      if (!result.ok) {
        return json({ error: { message: result.error }, verified: false }, 400, cors)
      }
      return json({ ok: true, verified: true }, 200, cors)
    }

    if (path === '/mfa/totp/disable') {
      const result = await totpDisable(
        env,
        String(body.accessToken || ''),
        String(body.code || ''),
      )
      if (!result.ok) return json({ error: { message: result.error } }, 400, cors)
      return json({ ok: true, disabled: true }, 200, cors)
    }

    return json({ error: { message: 'Not found' } }, 404, cors)
  },
}
