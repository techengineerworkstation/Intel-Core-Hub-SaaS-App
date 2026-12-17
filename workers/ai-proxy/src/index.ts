/**
 * IntelCore AI Proxy
 *
 * A tiny Cloudflare Worker that fronts Workers AI for the IntelCore web app.
 *
 * Why a Worker instead of calling api.cloudflare.com from the browser?
 *   1. Cloudflare's API does not send CORS headers, so browsers cannot call it directly.
 *   2. Keeping the Cloudflare API token in a Worker means it never ships in the JS bundle.
 *
 * The Worker speaks the OpenAI chat-completions protocol on the outside, so the
 * frontend code is provider-agnostic and needs no changes when swapping models.
 */

interface Env {
  AI: {
    run: (model: string, input: Record<string, unknown>) => Promise<unknown>
  }
  ALLOWED_ORIGINS: string
  MODEL: string
}

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

const encoder = new TextEncoder()
const decoder = new TextDecoder()

function corsHeaders(env: Env, request: Request): Record<string, string> {
  const origin = request.headers.get('Origin') || ''
  const allowed = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  // Reflect the caller's origin only if it is on the allowlist.
  const allowOrigin = allowed.includes(origin) ? origin : allowed[0] || '*'

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
}

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  })
}

/**
 * Convert a Workers AI SSE stream into OpenAI-style `data: {...}` chunks.
 * Workers AI payloads use `{ response: "..." }`; we normalise to
 * `{ choices: [{ delta: { content } }] }` so the existing frontend parser works untouched.
 */
function toOpenAIStream(aiStream: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = aiStream.getReader()
      let buffer = ''

      const emit = (content: string) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ choices: [{ index: 0, delta: { content } }] })}\n\n`),
        )
      }

      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() ?? ''

          for (const rawLine of lines) {
            const line = rawLine.trim()
            if (!line) continue

            // Accept both `data: {...}` SSE lines and bare JSON lines.
            const payload = line.startsWith('data:') ? line.slice(5).trim() : line
            if (!payload || payload === '[DONE]') continue

            try {
              const parsed = JSON.parse(payload)
              const content = parsed.response ?? parsed.choices?.[0]?.delta?.content
              if (content) emit(content)
            } catch {
              // Ignore partial/malformed chunks.
            }
          }
        }

        // Flush anything left in the buffer.
        if (buffer.trim()) {
          const payload = buffer.startsWith('data:') ? buffer.slice(5).trim() : buffer.trim()
          try {
            const parsed = JSON.parse(payload)
            const content = parsed.response ?? parsed.choices?.[0]?.delta?.content
            if (content) emit(content)
          } catch {
            // nothing to flush
          }
        }
      } finally {
        controller.enqueue(encoder.encode('data: [DONE]\n\n'))
        controller.close()
      }
    },
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const cors = corsHeaders(env, request)

    // Browser preflight.
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors })
    }

    if (request.method !== 'POST') {
      return json({ error: { message: 'Method not allowed' } }, 405, cors)
    }

    try {
      const body = (await request.json()) as {
        messages?: ChatMessage[]
        temperature?: number
        max_tokens?: number
        stream?: boolean
      }

      const messages = body.messages ?? []
      if (!Array.isArray(messages) || messages.length === 0) {
        return json({ error: { message: '`messages` must be a non-empty array' } }, 400, cors)
      }

      const temperature = body.temperature ?? 0.7
      const max_tokens = body.max_tokens ?? 2048
      const stream = body.stream === true
      const model = env.MODEL || '@cf/meta/llama-3.3-70b-instruct'

      const input = { messages, temperature, max_tokens, stream }

      if (stream) {
        const aiStream = (await env.AI.run(model, input)) as ReadableStream<Uint8Array>
        return new Response(toOpenAIStream(aiStream), {
          headers: {
            ...cors,
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache, no-transform',
            Connection: 'keep-alive',
          },
        })
      }

      const result = (await env.AI.run(model, input)) as { response?: string }
      const content = result?.response ?? ''

      return json(
        {
          id: `chatcmpl-${Date.now()}`,
          object: 'chat.completion',
          model,
          choices: [
            { index: 0, message: { role: 'assistant', content }, finish_reason: 'stop' },
          ],
          usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
        },
        200,
        cors,
      )
    } catch (err) {
      return json({ error: { message: err instanceof Error ? err.message : 'AI request failed' } }, 500, cors)
    }
  },
}
