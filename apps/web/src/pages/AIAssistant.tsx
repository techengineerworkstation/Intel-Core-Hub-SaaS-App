import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  MicrophoneIcon,
  PaperAirplaneIcon,
  PhoneIcon,
  VideoCameraIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { groqChatStream } from '../lib/groq'
import { clsx } from 'clsx'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.03 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const channels = [
  { id: 'web', name: 'Website Widget', status: 'active', conversations: 234 },
  { id: 'whatsapp', name: 'WhatsApp Business', status: 'active', conversations: 156 },
  { id: 'telegram', name: 'Telegram Bot', status: 'active', conversations: 89 },
  { id: 'voice', name: 'Voice Assistant', status: 'active', conversations: 45 },
  { id: 'sms', name: 'SMS Gateway', status: 'pending', conversations: 0 },
]

const recentConversations = [
  { id: 1, customer: 'Alice Johnson', channel: 'web', lastMessage: 'What services do you offer?', time: '2 min ago', sentiment: 'neutral', status: 'active' },
  { id: 2, customer: 'Bob Williams', channel: 'whatsapp', lastMessage: 'Can I get a quote for mobile app?', time: '15 min ago', sentiment: 'positive', status: 'active' },
  { id: 3, customer: 'Carol Davis', channel: 'telegram', lastMessage: 'How much does branding cost?', time: '1 hour ago', sentiment: 'neutral', status: 'active' },
  { id: 4, customer: 'David Brown', channel: 'voice', lastMessage: 'Call about vulnerability assessment', time: '2 hours ago', sentiment: 'positive', status: 'closed' },
]

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const suggestedResponses = [
  'Tell me about your services',
  'What are your pricing plans?',
  'How can I get started?',
  'Do you offer support?',
]

export const AIAssistant = () => {
  const [selectedConversation, setSelectedConversation] = useState(recentConversations[0])
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: "Hello! I'm your AI assistant. How can I help you today? I can answer questions about our services, pricing, or help you get started with IntelCore.",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isStreaming, setIsStreaming] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const streamingIdRef = useRef<number>(0)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!inputMessage.trim() || isStreaming) return

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      content: inputMessage.trim(),
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInputMessage('')
    setIsStreaming(true)

    const assistantId = ++streamingIdRef.current
    let assistantContent = ''

    // Add placeholder for streaming response
    setMessages((prev) => [
      ...prev,
      {
        id: assistantId,
        role: 'assistant',
        content: '',
        timestamp: new Date(),
      },
    ])

    try {
      const history = messages.map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      }))

      await groqChatStream(
        userMsg.content,
        history,
        (chunk) => {
          assistantContent += chunk
          setMessages((prev) =>
            prev.map((m) => (m.id === assistantId ? { ...m, content: assistantContent } : m)),
          )
        },
        (fullText) => {
          assistantContent = fullText
        },
      )
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: "I apologize — I'm having trouble connecting right now. Please try again in a moment." }
            : m,
        ),
      )
    } finally {
      setIsStreaming(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const sentimentColors = {
    positive: 'text-success-500',
    neutral: 'text-metallic-500',
    negative: 'text-error-500',
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-metallic-900">AI Assistant</h1>
          <p className="text-metallic-500 mt-1">Manage your AI Assistance Engine Driven chat and voice agents.</p>
        </div>
        <Button>
          <MicrophoneIcon className="w-5 h-5 mr-2" />
          Configure Agent
        </Button>
      </motion.div>

      {/* Channel Stats */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {channels.map((channel) => (
          <Card key={channel.id} hover className="text-center">
            <Badge variant={channel.status === 'active' ? 'success' : 'warning'} dot className="mb-2">
              {channel.status}
            </Badge>
            <p className="text-2xl font-bold text-metallic-900">{channel.conversations}</p>
            <p className="text-sm text-metallic-500 mt-1">{channel.name}</p>
          </Card>
        ))}
      </motion.div>

      {/* Main Content */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-metallic-900 mb-4">Conversations</h3>
          <div className="space-y-2">
            {recentConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={clsx(
                  'p-3 rounded-xl cursor-pointer transition-all',
                  selectedConversation?.id === conv.id ? 'bg-primary-50 border border-primary-200' : 'hover:bg-metallic-50',
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-semibold text-sm">
                      {conv.customer.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-metallic-900 text-sm">{conv.customer}</p>
                      <span className="text-xs text-metallic-400">{conv.time}</span>
                    </div>
                    <p className="text-sm text-metallic-500 truncate mt-0.5">{conv.lastMessage}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="info" size="sm">{conv.channel}</Badge>
                      <span className={clsx('text-xs', sentimentColors[conv.sentiment as keyof typeof sentimentColors])}>
                        {conv.sentiment}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Chat Interface */}
        <Card className="lg:col-span-2 flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between pb-4 border-b border-metallic-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-600 font-semibold text-sm">
                  {selectedConversation?.customer.split(' ').map((n) => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-medium text-metallic-900">{selectedConversation?.customer}</p>
                <p className="text-sm text-metallic-500 capitalize">{selectedConversation?.channel}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <PhoneIcon className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <VideoCameraIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-4 min-h-[400px] max-h-[500px] overflow-y-auto">
            {messages.map((msg) => (
              <div key={msg.id} className={clsx('flex gap-3', msg.role === 'user' && 'justify-end')}>
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <SparklesIcon className="w-4 h-4 text-primary-600" />
                  </div>
                )}
                <div
                  className={clsx(
                    'rounded-2xl p-4 max-w-md',
                    msg.role === 'assistant' ? 'bg-metallic-100 rounded-tl-none' : 'bg-primary-500 text-white rounded-tr-none',
                  )}
                >
                  <p className={clsx('whitespace-pre-wrap', msg.role === 'assistant' ? 'text-metallic-700' : 'text-white')}>
                    {msg.content}
                    {isStreaming && msg.id === messages[messages.length - 1]?.id && msg.role === 'assistant' && (
                      <span className="inline-block w-2 h-4 bg-primary-500 ml-1 animate-pulse" />
                    )}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Responses */}
          <div className="px-4 py-2 border-t border-metallic-100">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {suggestedResponses.map((response, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(response)}
                  className="flex-shrink-0 px-3 py-1.5 bg-metallic-100 hover:bg-primary-100 text-sm text-metallic-600 hover:text-primary-600 rounded-full transition-colors"
                >
                  {response}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-metallic-100">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsRecording(!isRecording)}
                className={clsx(isRecording && 'text-error-500')}
              >
                <MicrophoneIcon className="w-5 h-5" />
              </Button>
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={isStreaming ? 'AI is responding...' : 'Type your message...'}
                className="flex-1"
                disabled={isStreaming}
              />
              <Button size="sm" onClick={handleSend} disabled={isStreaming || !inputMessage.trim()}>
                <PaperAirplaneIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}
