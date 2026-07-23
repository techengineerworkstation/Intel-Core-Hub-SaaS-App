import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  CpuChipIcon,
  XMarkIcon,
  CheckIcon,
  ClockIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline'
import { clsx } from 'clsx'

interface ChatWidgetProps {
  type: 'whatsapp' | 'telegram' | 'groq'
  position?: 'bottom-right' | 'bottom-left'
}

const widgetConfigs = {
  whatsapp: {
    name: 'WhatsApp Support',
    icon: ChatBubbleLeftRightIcon,
    color: '#25D366',
    bgColor: 'bg-green-500',
    message: 'Hi! How can we help you today?',
  },
  telegram: {
    name: 'Telegram Support',
    icon: PaperAirplaneIcon,
    color: '#0088cc',
    bgColor: 'bg-blue-500',
    message: 'Welcome! Ask us anything.',
  },
  groq: {
    name: 'AI Assistant (Groq)',
    icon: CpuChipIcon,
    color: '#F59E0B',
    bgColor: 'bg-amber-500',
    message: 'I\'m your AI assistant powered by Groq. How can I help?',
  },
}

export const ChatWidget = ({ type, position = 'bottom-right' }: ChatWidgetProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string; time: Date }>>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const config = widgetConfigs[type]

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { role: 'assistant', content: config.message, time: new Date() },
      ])
    }
  }, [isOpen, config.message])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage = { role: 'user' as const, content: inputValue, time: new Date() }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate API response
    if (type === 'groq') {
      try {
        const response = await fetch('/api/groq-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: userMessage.content, history: messages }),
        })
        const data = await response.json()
        setMessages(prev => [...prev, { role: 'assistant', content: data.response, time: new Date() }])
      } catch {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I\'m having trouble connecting. Please try again.', time: new Date() }])
      }
    } else {
      setTimeout(() => {
        const responses = {
          whatsapp: "Thanks for reaching out via WhatsApp! Our team will get back to you shortly.",
          telegram: "Thanks for your message on Telegram! We'll respond as soon as possible.",
        }
        setMessages(prev => [...prev, { role: 'assistant', content: responses[type], time: new Date() }])
      }, 1000)
    }
    setIsTyping(false)
  }

  if (!isOpen) {
    return (
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={clsx(
          'fixed z-50 p-4 rounded-full shadow-xl transition-all duration-300',
          config.bgColor,
          'text-white',
          position === 'bottom-right' ? 'bottom-6 right-6' : 'bottom-6 left-6'
        )}
        aria-label={`Open ${config.name}`}
      >
        <config.icon className="w-6 h-6" />
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className={clsx(
        'fixed z-50 flex flex-col w-full max-w-sm h-[500px] shadow-2xl rounded-2xl overflow-hidden',
        position === 'bottom-right' ? 'bottom-6 right-6' : 'bottom-6 left-6'
      )}
    >
      {/* Header */}
      <div className={clsx('flex items-center justify-between p-4', config.bgColor.replace('bg-', 'bg-').replace('500', '600'), 'text-white')}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <config.icon className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold">{config.name}</p>
            <p className="text-xs opacity-80">Online • Typically replies in minutes</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="p-2 rounded-lg hover:bg-white/20 transition-colors"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-metallic-50" ref={messagesEndRef}>
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            <div className={clsx(
              'max-w-[80%] px-4 py-3 rounded-2xl',
              msg.role === 'user'
                ? 'bg-primary-600 text-white rounded-tr-none'
                : 'bg-white text-metallic-900 rounded-tl-none shadow-sm'
            )}>
              <p className="text-sm">{msg.content}</p>
              <p className={clsx('text-xs mt-1', msg.role === 'user' ? 'text-primary-100' : 'text-metallic-400')}>
                {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-white text-metallic-900 rounded-2xl rounded-tl-none shadow-sm px-4 py-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-metallic-300 rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-metallic-300 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
              <span className="w-2 h-2 bg-metallic-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 border-t border-metallic-100 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 border border-metallic-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className={clsx(
              'p-2.5 rounded-full text-white transition-colors disabled:opacity-50',
              config.bgColor
            )}
          >
            <PaperAirplaneIcon className="w-5 h-5" />
          </button>
        </div>
      </form>
    </motion.div>
  )
}

export const ChatWidgets = () => {
  return (
    <>
      <ChatWidget type="whatsapp" position="bottom-right" />
      <ChatWidget type="telegram" position="bottom-left" />
      <ChatWidget type="groq" position="bottom-right" />
    </>
  )
}