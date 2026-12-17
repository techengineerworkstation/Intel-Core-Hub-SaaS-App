import { useState, useRef, useCallback } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { aiChatStream } from '../lib/ai'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const SUGGESTIONS = [
  'How can I increase my revenue?',
  'What marketing channels should I use?',
  'Help me write a sales email',
  'Analyze my business health',
]

export const AIAssistantScreen = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [streamingText, setStreamingText] = useState('')
  const flatListRef = useRef<FlatList>(null)

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsLoading(true)
    setStreamingText('')

    try {
      const history = messages.slice(-10).map(m => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      }))

      let fullText = ''
      await aiChatStream(
        text.trim(),
        history,
        (chunk) => {
          fullText += chunk
          setStreamingText(fullText)
        },
        (finalText) => {
          const assistantMsg: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: finalText,
            timestamp: new Date(),
          }
          setMessages(prev => [...prev, assistantMsg])
          setStreamingText('')
        },
      )
    } catch (error: any) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message}. Please try again.`,
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setIsLoading(false)
      setStreamingText('')
    }
  }, [messages, isLoading])

  const renderMessage = ({ item }: { item: Message }) => (
    <View style={[styles.messageBubble, item.role === 'user' ? styles.userBubble : styles.assistantBubble]}>
      {item.role === 'assistant' && (
        <View style={styles.aiAvatar}>
          <Ionicons name="sparkles" size={14} color="#0c90e9" />
        </View>
      )}
      <View style={[styles.messageContent, item.role === 'user' ? styles.userContent : styles.assistantContent]}>
        <Text style={[styles.messageText, item.role === 'user' ? styles.userText : styles.assistantText]}>
          {item.content}
        </Text>
      </View>
    </View>
  )

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.aiHeaderAvatar}>
            <Ionicons name="sparkles" size={20} color="#0c90e9" />
          </View>
          <View>
            <Text style={styles.headerTitle}>AI Assistant</Text>
            <Text style={styles.headerSubtitle}>Powered by Cloudflare Workers AI</Text>
          </View>
        </View>
        <View style={styles.statusDot} />
      </View>

      {/* Messages */}
      {messages.length === 0 && !streamingText ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Ionicons name="chatbubbles" size={48} color="#0c90e9" />
          </View>
          <Text style={styles.emptyTitle}>How can I help you?</Text>
          <Text style={styles.emptySubtitle}>Ask me anything about your business</Text>
          <View style={styles.suggestionsContainer}>
            {SUGGESTIONS.map((s, i) => (
              <TouchableOpacity key={i} style={styles.suggestionChip} onPress={() => sendMessage(s)}>
                <Text style={styles.suggestionText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.messageList}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />
          {streamingText ? (
            <View style={[styles.messageBubble, styles.assistantBubble, { marginBottom: 8 }]}>
              <View style={styles.aiAvatar}>
                <Ionicons name="sparkles" size={14} color="#0c90e9" />
              </View>
              <View style={[styles.messageContent, styles.assistantContent]}>
                <Text style={[styles.messageText, styles.assistantText]}>{streamingText}</Text>
              </View>
            </View>
          ) : null}
        </KeyboardAvoidingView>
      )}

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Ask me anything..."
          placeholderTextColor="#94a3b8"
          value={input}
          onChangeText={setInput}
          multiline
          maxLength={2000}
        />
        <TouchableOpacity
          style={[styles.sendButton, (!input.trim() || isLoading) && styles.sendButtonDisabled]}
          onPress={() => sendMessage(input)}
          disabled={!input.trim() || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <Ionicons name="send" size={18} color="white" />
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14, backgroundColor: 'white',
    borderBottomWidth: 1, borderBottomColor: '#e2e8f0',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  aiHeaderAvatar: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: '#f0f7ff',
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  headerSubtitle: { fontSize: 12, color: '#94a3b8' },
  statusDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#22c55e' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 },
  emptyIcon: {
    width: 80, height: 80, borderRadius: 24, backgroundColor: '#f0f7ff',
    justifyContent: 'center', alignItems: 'center', marginBottom: 16,
  },
  emptyTitle: { fontSize: 22, fontWeight: 'bold', color: '#0f172a', marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: '#64748b', marginBottom: 32 },
  suggestionsContainer: { width: '100%', gap: 10 },
  suggestionChip: {
    backgroundColor: 'white', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 18,
    borderWidth: 1, borderColor: '#e2e8f0',
    shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  suggestionText: { fontSize: 14, color: '#334155' },
  messageList: { padding: 16, paddingBottom: 8 },
  messageBubble: { flexDirection: 'row', marginBottom: 12, maxWidth: '85%' },
  userBubble: { alignSelf: 'flex-end' },
  assistantBubble: { alignSelf: 'flex-start' },
  aiAvatar: {
    width: 28, height: 28, borderRadius: 8, backgroundColor: '#f0f7ff',
    justifyContent: 'center', alignItems: 'center', marginRight: 8, marginTop: 2,
  },
  messageContent: { borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12 },
  userContent: { backgroundColor: '#0c90e9', borderBottomRightRadius: 4 },
  assistantContent: { backgroundColor: 'white', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#e2e8f0' },
  messageText: { fontSize: 15, lineHeight: 22 },
  userText: { color: 'white' },
  assistantText: { color: '#1e293b' },
  inputContainer: {
    flexDirection: 'row', alignItems: 'flex-end', padding: 12, backgroundColor: 'white',
    borderTopWidth: 1, borderTopColor: '#e2e8f0', gap: 10,
  },
  textInput: {
    flex: 1, backgroundColor: '#f8fafc', borderRadius: 12, paddingHorizontal: 16,
    paddingVertical: 12, fontSize: 15, color: '#0f172a', maxHeight: 100,
    borderWidth: 1, borderColor: '#e2e8f0',
  },
  sendButton: {
    width: 44, height: 44, borderRadius: 12, backgroundColor: '#0c90e9',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3, shadowRadius: 4, elevation: 3,
  },
  sendButtonDisabled: { opacity: 0.5 },
})
