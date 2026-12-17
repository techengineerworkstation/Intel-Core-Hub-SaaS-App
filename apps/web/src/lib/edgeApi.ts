/**
 * Client for the IntelCore edge API (Cloudflare Worker).
 *
 * The Worker keeps server credentials (Resend, Composio) off the browser and
 * applies rate limiting + security headers to every response.
 */

export const EDGE_API_URL = (
  import.meta.env.VITE_CLOUDFLARE_AI_URL || ''
).replace(/\/+$/, '')

export interface EdgeError {
  message: string
  status: number
}

/** True when the edge API has been configured for this build. */
export const isEdgeConfigured = Boolean(EDGE_API_URL)

/**
 * POSTs JSON to an edge endpoint.
 * @throws {EdgeError} with a user-safe message on failure.
 */
export async function postEdge<T = unknown>(
  path: string,
  body: Record<string, unknown>,
  options: { timeoutMs?: number } = {},
): Promise<T> {
  if (!EDGE_API_URL) {
    throw Object.assign(new Error('This feature is not configured yet.'), {
      status: 0,
    } as Partial<EdgeError>)
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 20_000)

  try {
    const response = await fetch(`${EDGE_API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      body: JSON.stringify(body),
      signal: controller.signal,
    })

    const data = (await response.json().catch(() => ({}))) as {
      error?: { message?: string }
    }

    if (!response.ok) {
      throw Object.assign(
        new Error(data?.error?.message || 'Something went wrong. Please try again.'),
        { status: response.status } as Partial<EdgeError>,
      )
    }

    return data as T
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw Object.assign(new Error('The request timed out. Please try again.'), {
        status: 408,
      } as Partial<EdgeError>)
    }
    throw err
  } finally {
    clearTimeout(timeout)
  }
}
