/**
 * Composio proxy — creates connection links for third-party toolkits (Slack).
 *
 * Why a Worker? The Composio API key is a server credential; it must never be
 * shipped in the browser bundle. The browser asks this endpoint for a hosted
 * authorization URL and is redirected there to complete OAuth.
 *
 * Endpoint: POST /composio/link
 * Body:     { toolkit: "slack", userId: string, redirectUrl?: string }
 * Returns:  { url: string }
 */

import type { Env } from './ai'

const ALLOWED_TOOLKITS = new Set(['slack'])
const COMPOSIO_BASE = 'https://backend.composio.dev'

export interface ComposioLinkResult {
  ok: boolean
  url?: string
  error?: string
}

export async function createConnectionLink(
  env: Env,
  toolkit: string,
  userId: string,
  redirectUrl?: string,
): Promise<ComposioLinkResult> {
  if (!env.COMPOSIO_API_KEY) {
    return { ok: false, error: 'Integrations are not configured yet (COMPOSIO_API_KEY missing).' }
  }

  if (!ALLOWED_TOOLKITS.has(toolkit)) {
    return { ok: false, error: `Unsupported toolkit: ${toolkit}` }
  }

  if (!userId) {
    return { ok: false, error: 'A signed-in user is required to connect an integration.' }
  }

  // Composio scopes every connection to a stable, app-controlled user id.
  const composioUserId = `intelcore_${userId}`.slice(0, 64)

  try {
    const response = await fetch(`${COMPOSIO_BASE}/api/v3.1/connected_accounts/link`, {
      method: 'POST',
      headers: {
        'x-api-key': env.COMPOSIO_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        toolkit,
        user_id: composioUserId,
        redirect_url: redirectUrl,
        allow_cross_domain: true,
      }),
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      // Fall back to the v3 endpoint for accounts still on the older API.
      if (response.status === 404 || response.status === 405) {
        return await legacyLink(env, toolkit, composioUserId, redirectUrl)
      }
      return { ok: false, error: `Composio ${response.status}: ${detail.slice(0, 300)}` }
    }

    const data = (await response.json().catch(() => ({}))) as {
      redirectUrl?: string
      redirect_url?: string
      data?: { redirectUrl?: string }
    }

    const url = data.redirectUrl || data.redirect_url || data.data?.redirectUrl
    if (!url) return { ok: false, error: 'Composio did not return an authorization URL.' }
    return { ok: true, url }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Connection failed' }
  }
}

/** Older Composio API shape, kept as a compatibility fallback. */
async function legacyLink(
  env: Env,
  toolkit: string,
  userId: string,
  redirectUrl?: string,
): Promise<ComposioLinkResult> {
  try {
    const response = await fetch(`${COMPOSIO_BASE}/api/v1/connected_accounts`, {
      method: 'POST',
      headers: {
        'x-api-key': env.COMPOSIO_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        toolkit,
        user_id: userId,
        redirect_url: redirectUrl,
      }),
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      return { ok: false, error: `Composio ${response.status}: ${detail.slice(0, 300)}` }
    }

    const data = (await response.json().catch(() => ({}))) as {
      redirectUrl?: string
      redirect_url?: string
    }
    const url = data.redirectUrl || data.redirect_url
    if (!url) return { ok: false, error: 'Composio did not return an authorization URL.' }
    return { ok: true, url }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Connection failed' }
  }
}
