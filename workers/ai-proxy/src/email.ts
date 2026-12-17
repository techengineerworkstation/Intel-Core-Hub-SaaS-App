/**
 * Email delivery through Resend.
 *
 * The Resend API key lives only as a Worker secret — it never reaches the
 * browser bundle. Two callers use this module:
 *   - the public contact form  → inbox of contact@intelcorehub.sbs
 *   - the MFA module           → one-time login codes
 */

import type { Env } from './ai'

export interface SendEmailOptions {
  to: string | string[]
  subject: string
  html: string
  text?: string
  replyTo?: string
  tag?: string
}

export interface SendEmailResult {
  ok: boolean
  id?: string
  error?: string
}

export async function sendEmail(
  env: Env,
  options: SendEmailOptions,
): Promise<SendEmailResult> {
  if (!env.RESEND_API_KEY) {
    return { ok: false, error: 'Email is not configured (RESEND_API_KEY missing).' }
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.EMAIL_FROM || 'IntelCore <no-reply@intelcorehub.sbs>',
        to: Array.isArray(options.to) ? options.to : [options.to],
        subject: options.subject,
        html: options.html,
        text: options.text,
        reply_to: options.replyTo,
        tags: options.tag ? [{ name: 'category', value: options.tag }] : undefined,
      }),
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      return { ok: false, error: `Resend ${response.status}: ${detail.slice(0, 300)}` }
    }

    const data = (await response.json().catch(() => ({}))) as { id?: string }
    return { ok: true, id: data.id }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Email send failed' }
  }
}

/* -------------------------------------------------------------------------- */
/* Templates                                                                  */
/* -------------------------------------------------------------------------- */

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

export interface ContactSubmission {
  name: string
  email: string
  company?: string
  phone?: string
  subject: string
  message: string
}

/** Renders the contact-form notification delivered to the inbox. */
export function contactEmailHtml(submission: ContactSubmission): string {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:8px 12px;color:#64748b;font-size:13px;width:130px;border-bottom:1px solid #e2e8f0">${label}</td>` +
    `<td style="padding:8px 12px;color:#0f172a;font-size:14px;border-bottom:1px solid #e2e8f0">${escapeHtml(value)}</td></tr>`

  return `
  <div style="font-family:Inter,Segoe UI,Arial,sans-serif;background:#f8fafc;padding:24px">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden">
      <div style="background:linear-gradient(135deg,#0c90e9,#015aa2);padding:20px 24px">
        <h1 style="margin:0;color:#fff;font-size:18px">New contact form submission</h1>
        <p style="margin:6px 0 0;color:rgba(255,255,255,.85);font-size:13px">intelcorehub.sbs</p>
      </div>
      <table style="width:100%;border-collapse:collapse">
        ${row('Name', submission.name)}
        ${row('Email', submission.email)}
        ${row('Company', submission.company || '—')}
        ${row('Phone', submission.phone || '—')}
        ${row('Subject', submission.subject)}
      </table>
      <div style="padding:16px 24px 24px">
        <p style="margin:0 0 8px;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:.06em">Message</p>
        <p style="margin:0;color:#0f172a;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(
          submission.message,
        )}</p>
      </div>
    </div>
  </div>`
}

/** Renders the one-time login code email. */
export function mfaCodeEmailHtml(code: string, minutes: number): string {
  return `
  <div style="font-family:Inter,Segoe UI,Arial,sans-serif;background:#f8fafc;padding:24px">
    <div style="max-width:480px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden">
      <div style="background:linear-gradient(135deg,#0c90e9,#015aa2);padding:20px 24px">
        <h1 style="margin:0;color:#fff;font-size:18px">Your IntelCore sign-in code</h1>
      </div>
      <div style="padding:24px;text-align:center">
        <p style="margin:0 0 16px;color:#475569;font-size:14px;line-height:1.6">
          Enter this code to finish signing in. It expires in ${minutes} minutes.
        </p>
        <div style="font-size:34px;letter-spacing:.28em;font-weight:700;color:#0f172a;background:#f1f5f9;border-radius:12px;padding:18px 12px">
          ${code}
        </div>
        <p style="margin:20px 0 0;color:#94a3b8;font-size:12px;line-height:1.6">
          If you did not try to sign in, you can safely ignore this email — no one can access
          your account without the code.
        </p>
      </div>
    </div>
  </div>`
}
