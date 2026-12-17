/**
 * IntelCore AI endpoint — OpenAI-compatible chat completions backed by
 * Cloudflare Workers AI.
 *
 * Kept provider-agnostic on the outside so the frontend needs no changes if
 * the model ever changes again.
 */

export interface Env {
  AI: {
    run: (model: string, input: Record<string, unknown>) => Promise<unknown>
  }
  ALLOWED_ORIGINS: string
  MODEL: string
  /** Where contact-form email is delivered. */
  CONTACT_TO_EMAIL: string
  /** Verified Resend sender, e.g. `IntelCore <no-reply@intelcorehub.sbs>`. */
  EMAIL_FROM: string
  /** Public Supabase project URL (used to resolve the calling user). */
  SUPABASE_URL: string
  /** Public Supabase publishable key (never a secret). */
  SUPABASE_PUBLISHABLE_KEY: string
  /** Secret: Resend API key. */
  RESEND_API_KEY: string
  /** Secret: Composio API key. */
  COMPOSIO_API_KEY: string
  /** KV namespace holding hashed email MFA codes. */
  MFA_KV: KVNamespace
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

const encoder = new TextEncoder()
const decoder = new TextDecoder()

/** Convert a Workers AI SSE stream into OpenAI-style `data: {...}` chunks. */
function toOpenAIStream(aiStream: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = aiStream.getReader()
      let buffer = ''

      const emit = (content: string) => {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ choices: [{ index: 0, delta: { content } }] })}\n\n`,
          ),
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

export async function handleChat(
  body: Record<string, unknown>,
  env: Env,
  cors: Record<string, string>,
): Promise<Response> {
  try {
    const payload = body as {
      messages?: ChatMessage[]
      temperature?: number
      max_tokens?: number
      stream?: boolean
    }

    const messages = payload.messages ?? []
    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json(
        { error: { message: '`messages` must be a non-empty array' } },
        { status: 400, headers: cors },
      )
    }

    // Bound prompt size so a runaway client cannot inflate compute costs.
    const bounded = messages.slice(-30).map((m) => ({
      role: m.role,
      content: String(m.content ?? '').slice(0, 8000),
    }))

    const temperature = Math.min(Math.max(Number(payload.temperature ?? 0.7), 0), 2)
    const max_tokens = Math.min(Math.max(Number(payload.max_tokens ?? 2048), 1), 4096)
    const stream = payload.stream === true
    const model = env.MODEL || '@cf/meta/llama-3.3-70b-instruct-fp8-fast'

    const input = { messages: bounded, temperature, max_tokens, stream }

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

    return Response.json(
      {
        id: `chatcmpl-${Date.now()}`,
        object: 'chat.completion',
        model,
        choices: [
          { index: 0, message: { role: 'assistant', content }, finish_reason: 'stop' },
        ],
        usage: { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 },
      },
      { headers: cors },
    )
  } catch (err) {
    return Response.json(
      { error: { message: err instanceof Error ? err.message : 'AI request failed' } },
      { status: 500, headers: cors },
    )
  }
}
