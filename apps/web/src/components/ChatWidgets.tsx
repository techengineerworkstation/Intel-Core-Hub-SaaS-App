import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  CpuChipIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { clsx } from 'clsx'
import { aiChat, type ChatMessage } from '../lib/ai'
import { SYSTEM_PROMPTS } from '../lib/prompts'
import { whatsappLink, COMPANY } from '../lib/company'

interface UiMessage {
  role: 'user' | 'assistant'
  content: string
  time: Date
}

/** Opening line the assistant greets prospects with. */
const GREETING =
  "Hi! I'm the IntelCore assistant. Ask me about features, pricing, security or how to get started."

const SUGGESTIONS = [
  'What does IntelCore do?',
  'How much does it cost?',
  'How do I get started?',
  'Is my data secure?',
]

const WHATSAPP_MESSAGE =
  'Hi IntelCore! I would like some help choosing the right plan for my business.'

/**
 * Support button #1 — WhatsApp Business.
 *
 * Opens a real WhatsApp chat with the business line. No fake chat window, so
 * it can never duplicate the AI assistant sitting next to it.
 */
const WhatsAppButton = () => (
  <motion.a
    href={whatsappLink(WHATSAPP_MESSAGE)}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.94 }}
    className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-colors hover:bg-[#1eb955]"
    aria-label={`Chat with IntelCore on WhatsApp (${COMPANY.whatsapp})`}
    title="Chat with us on WhatsApp"
  >
    <ChatBubbleLeftRightIcon className="h-6 w-6" />
    <span className="pointer-events-none absolute right-16 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-metallic-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
      WhatsApp Business
    </span>
  </motion.a>
)

/**
 * Support button #2 — AI assistant trained on IntelCore's features, plans and
 * security model, answering prospects directly through Workers AI.
 */
const AIAssistantButton = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<UiMessage[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [error, setError] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const startedRef = useRef(false)

  // Seed the greeting once, when the panel first opens.
  useEffect(() => {
    if (isOpen && !startedRef.current) {
      startedRef.current = true
      setMessages([{ role: 'assistant', content: GREETING, time: new Date() }])
    }
  }, [isOpen])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isTyping])

  const history: ChatMessage[] = useMemo(
    () =>
      messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    [messages],
  )

  const send = async (text: string) => {
    const content = text.trim()
    if (!content || isTyping) return

    setError('')
    setMessages((prev) => [...prev, { role: 'user', content, time: new Date() }])
    setInputValue('')
    setIsTyping(true)

    try {
      const reply = await aiChat(content, history, SYSTEM_PROMPTS.support)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: reply || 'I could not answer that just now — please try again.', time: new Date() },
      ])
    } catch {
      setError('I could not reach the assistant. Please try again in a moment.')
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen((open) => !open)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/30 transition-colors hover:from-primary-600 hover:to-primary-800"
        aria-label={isOpen ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={isOpen}
        title="Ask the IntelCore AI assistant"
      >
        {isOpen ? (
          <XMarkIcon className="h-6 w-6" />
        ) : (
          <CpuChipIcon className="h-6 w-6" />
        )}
        {!isOpen && (
          <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-success-500" />
        )}
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            role="dialog"
            aria-label="IntelCore AI assistant"
            className="fixed bottom-24 left-4 right-4 z-50 flex h-[520px] max-h-[70vh] flex-col overflow-hidden rounded-2xl border border-metallic-200 bg-white shadow-2xl sm:left-auto sm:right-6 sm:w-[380px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-primary-600 to-primary-700 p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <CpuChipIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">IntelCore Assistant</p>
                  <p className="text-xs opacity-80">Answers about features, plans & security</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 transition-colors hover:bg-white/20"
                aria-label="Close assistant"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-metallic-50 p-4">
              {messages.map((msg, index) => (
                <motion.div
                  key={`${index}-${msg.time.getTime()}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={clsx('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
                >
                  <div
                    className={clsx(
                      'max-w-[85%] whitespace-pre-wrap px-4 py-2.5 text-sm leading-relaxed',
                      msg.role === 'user'
                        ? 'rounded-2xl rounded-tr-none bg-primary-600 text-white'
                        : 'rounded-2xl rounded-tl-none bg-white text-metallic-900 shadow-sm',
                    )}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-none bg-white px-4 py-3 shadow-sm">
                    {[0, 0.15, 0.3].map((delay) => (
                      <span
                        key={delay}
                        className="h-2 w-2 animate-bounce rounded-full bg-metallic-400"
                        style={{ animationDelay: `${delay}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <p className="rounded-lg bg-error-50 px-3 py-2 text-xs text-error-700">{error}</p>
              )}

              {/* One-tap questions for prospects */}
              {messages.length <= 1 && !isTyping && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void send(suggestion)}
                      className="rounded-full border border-primary-200 bg-white px-3 py-1.5 text-xs font-medium text-primary-700 transition-colors hover:border-primary-400 hover:bg-primary-50"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                void send(inputValue)
              }}
              className="border-t border-metallic-100 bg-white p-3"
            >
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about features, pricing…"
                  maxLength={2000}
                  autoComplete="off"
                  className="min-w-0 flex-1 rounded-full border border-metallic-200 px-4 py-2.5 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary-600 text-white transition-colors hover:bg-primary-700 disabled:opacity-50"
                >
                  <PaperAirplaneIcon className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-2 text-center text-[11px] text-metallic-400">
                AI responses may be inaccurate. For account issues email {COMPANY.email}.
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/**
 * The two support entry points shown on every page:
 *   1. WhatsApp Business — a human team, one tap away.
 *   2. AI Assistant — instant answers about the product.
 * Rendered once (in App), never again from the Footer.
 */
export const ChatWidgets = () => (
  <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
    <AIAssistantButton />
    <WhatsAppButton />
  </div>
)

export default ChatWidgets
