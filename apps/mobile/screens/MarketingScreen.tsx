import { useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { generateMarketingContent } from '../lib/groq'

interface Campaign {
  id: string
  name: string
  channel: 'email' | 'whatsapp' | 'telegram' | 'social'
  status: 'draft' | 'active' | 'completed'
  sent: number
  opened: number
  clicked: number
}

const CHANNELS = [
  { key: 'email', label: 'Email', icon: 'mail', color: '#0c90e9' },
  { key: 'whatsapp', label: 'WhatsApp', icon: 'logo-whatsapp', color: '#22c55e' },
  { key: 'telegram', label: 'Telegram', icon: 'paper-plane', color: '#3b82f6' },
  { key: 'social', label: 'Social', icon: 'globe', color: '#8b5cf6' },
] as const

const MOCK_CAMPAIGNS: Campaign[] = [
  { id: '1', name: 'Q4 Product Launch', channel: 'email', status: 'active', sent: 1240, opened: 680, clicked: 210 },
  { id: '2', name: 'Black Friday Promo', channel: 'whatsapp', status: 'completed', sent: 3400, opened: 2800, clicked: 890 },
  { id: '3', name: 'Weekly Newsletter', channel: 'email', status: 'active', sent: 890, opened: 420, clicked: 95 },
  { id: '4', name: 'Telegram Broadcast', channel: 'telegram', status: 'draft', sent: 0, opened: 0, clicked: 0 },
  { id: '5', name: 'LinkedIn Thought Leadership', channel: 'social', status: 'active', sent: 12, opened: 4500, clicked: 320 },
]

export const MarketingScreen = ({ navigation }: any) => {
  const [campaigns, setCampaigns] = useState(MOCK_CAMPAIGNS)
  const [activeChannel, setActiveChannel] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showAIModal, setShowAIModal] = useState(false)
  const [aiAction, setAiAction] = useState<'subjects' | 'content' | 'analysis'>('subjects')
  const [aiResult, setAiResult] = useState<string[]>([])
  const [aiText, setAiText] = useState('')
  const [loadingAI, setLoadingAI] = useState(false)
  const [newCampaign, setNewCampaign] = useState({ name: '', channel: 'email' as string })

  const filtered = activeChannel ? campaigns.filter(c => c.channel === activeChannel) : campaigns

  const totalSent = campaigns.reduce((s, c) => s + c.sent, 0)
  const totalOpened = campaigns.reduce((s, c) => s + c.opened, 0)

  const runAI = async () => {
    setLoadingAI(true)
    setAiResult([])
    setAiText('')
    try {
      const context = `Channel: ${newCampaign.channel || 'email'}. Campaign: ${newCampaign.name || 'general marketing'}. Total campaigns: ${campaigns.length}. Total sent: ${totalSent}. Total opened: ${totalOpened}.`
      const result = await generateMarketingContent(aiAction, context)
      if (aiAction === 'subjects' && result.subjectLines) {
        setAiResult(result.subjectLines)
      } else {
        setAiText(result.content || result.analysis || 'No result')
      }
    } catch {
      setAiResult(['Don\'t miss out — exclusive offer inside', 'Your business deserves better tools', 'Quick question about your growth goals', 'New AI Assistance Engine Driven features launched', 'See how others are getting 3x results'])
    } finally {
      setLoadingAI(false)
    }
  }

  const handleCreate = () => {
    if (!newCampaign.name) return
    setCampaigns(prev => [{
      id: Date.now().toString(),
      name: newCampaign.name,
      channel: newCampaign.channel as any,
      status: 'draft',
      sent: 0, opened: 0, clicked: 0,
    }, ...prev])
    setShowCreateModal(false)
    setNewCampaign({ name: '', channel: 'email' })
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Marketing</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setShowCreateModal(true)}>
          <Ionicons name="add" size={22} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: '#f0f7ff' }]}>
            <Text style={styles.statValue}>{campaigns.length}</Text>
            <Text style={styles.statLabel}>Campaigns</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#f0fdf4' }]}>
            <Text style={[styles.statValue, { color: '#22c55e' }]}>{(totalSent / 1000).toFixed(1)}K</Text>
            <Text style={styles.statLabel}>Sent</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#fef3c7' }]}>
            <Text style={[styles.statValue, { color: '#f59e0b' }]}>
              {totalSent > 0 ? ((totalOpened / totalSent) * 100).toFixed(0) : 0}%
            </Text>
            <Text style={styles.statLabel}>Open Rate</Text>
          </View>
        </View>

        {/* Channels */}
        <Text style={styles.sectionTitle}>Channels</Text>
        <View style={styles.channelRow}>
          {CHANNELS.map(ch => (
            <TouchableOpacity
              key={ch.key}
              style={[styles.channelChip, activeChannel === ch.key && { backgroundColor: `${ch.color}15`, borderColor: ch.color }]}
              onPress={() => setActiveChannel(activeChannel === ch.key ? null : ch.key)}
            >
              <Ionicons name={ch.icon as any} size={20} color={ch.color} />
              <Text style={[styles.channelLabel, activeChannel === ch.key && { color: ch.color }]}>{ch.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* AI Button */}
        <TouchableOpacity style={styles.aiButton} onPress={() => setShowAIModal(true)}>
          <Ionicons name="sparkles" size={20} color="white" />
          <Text style={styles.aiButtonText}>Generate AI Content</Text>
        </TouchableOpacity>

        {/* Campaigns */}
        <Text style={styles.sectionTitle}>Campaigns</Text>
        {filtered.map(campaign => (
          <View key={campaign.id} style={styles.campaignCard}>
            <View style={styles.campaignHeader}>
              <View style={[styles.channelIcon, { backgroundColor: `${CHANNELS.find(ch => ch.key === campaign.channel)?.color}15` }]}>
                <Ionicons name={CHANNELS.find(ch => ch.key === campaign.channel)?.icon as any} size={20} color={CHANNELS.find(ch => ch.key === campaign.channel)?.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.campaignName}>{campaign.name}</Text>
                <Text style={styles.campaignChannel}>{campaign.channel}</Text>
              </View>
              <View style={[styles.statusTag, { backgroundColor: campaign.status === 'active' ? '#f0fdf4' : campaign.status === 'completed' ? '#f0f7ff' : '#f8fafc' }]}>
                <Text style={[styles.statusText, { color: campaign.status === 'active' ? '#22c55e' : campaign.status === 'completed' ? '#0c90e9' : '#94a3b8' }]}>
                  {campaign.status}
                </Text>
              </View>
            </View>
            {campaign.sent > 0 && (
              <View style={styles.campaignStats}>
                <View style={styles.campaignStat}>
                  <Text style={styles.campaignStatValue}>{campaign.sent.toLocaleString()}</Text>
                  <Text style={styles.campaignStatLabel}>Sent</Text>
                </View>
                <View style={styles.campaignStat}>
                  <Text style={styles.campaignStatValue}>{campaign.opened.toLocaleString()}</Text>
                  <Text style={styles.campaignStatLabel}>Opened</Text>
                </View>
                <View style={styles.campaignStat}>
                  <Text style={styles.campaignStatValue}>{campaign.clicked.toLocaleString()}</Text>
                  <Text style={styles.campaignStatLabel}>Clicked</Text>
                </View>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      {/* AI Modal */}
      <Modal visible={showAIModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>AI Content Generator</Text>
              <TouchableOpacity onPress={() => setShowAIModal(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={styles.aiActionRow}>
              {(['subjects', 'content', 'analysis'] as const).map(action => (
                <TouchableOpacity
                  key={action}
                  style={[styles.aiActionChip, aiAction === action && styles.aiActionActive]}
                  onPress={() => setAiAction(action)}
                >
                  <Text style={[styles.aiActionText, aiAction === action && styles.aiActionTextActive]}>{action}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={styles.runButton} onPress={runAI} disabled={loadingAI}>
              {loadingAI ? <ActivityIndicator color="white" /> : <><Ionicons name="sparkles" size={18} color="white" /><Text style={styles.runButtonText}>Generate</Text></>}
            </TouchableOpacity>
            {aiResult.length > 0 && (
              <View style={styles.aiResultContainer}>
                {aiResult.map((r, i) => (
                  <View key={i} style={styles.aiResultItem}>
                    <Ionicons name="checkmark-circle" size={16} color="#22c55e" />
                    <Text style={styles.aiResultText}>{r}</Text>
                  </View>
                ))}
              </View>
            )}
            {aiText ? <Text style={styles.aiTextResult}>{aiText}</Text> : null}
          </View>
        </View>
      </Modal>

      {/* Create Modal */}
      <Modal visible={showCreateModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Campaign</Text>
              <TouchableOpacity onPress={() => setShowCreateModal(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Campaign Name</Text>
              <TextInput style={styles.formInput} value={newCampaign.name} onChangeText={v => setNewCampaign(p => ({ ...p, name: v }))} placeholder="Black Friday Sale" placeholderTextColor="#94a3b8" />
            </View>
            <Text style={styles.formLabel}>Channel</Text>
            <View style={styles.channelRow}>
              {CHANNELS.map(ch => (
                <TouchableOpacity
                  key={ch.key}
                  style={[styles.channelChip, newCampaign.channel === ch.key && { backgroundColor: `${ch.color}15`, borderColor: ch.color }]}
                  onPress={() => setNewCampaign(p => ({ ...p, channel: ch.key }))}
                >
                  <Ionicons name={ch.icon as any} size={18} color={ch.color} />
                  <Text style={styles.channelLabel}>{ch.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={[styles.createButton, { marginTop: 20 }]} onPress={handleCreate}>
              <Text style={styles.createButtonText}>Create Campaign</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  backButton: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#f8fafc', justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#0f172a' },
  addButton: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#0c90e9', justifyContent: 'center', alignItems: 'center' },
  content: { padding: 16 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#0c90e9' },
  statLabel: { fontSize: 12, color: '#64748b', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a', marginBottom: 12, marginTop: 4 },
  channelRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  channelChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'white',
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1.5, borderColor: '#e2e8f0',
  },
  channelLabel: { fontSize: 13, color: '#334155', fontWeight: '500' },
  aiButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: '#0c90e9', borderRadius: 14, paddingVertical: 14, marginBottom: 24,
  },
  aiButtonText: { color: 'white', fontSize: 15, fontWeight: '600' },
  campaignCard: {
    backgroundColor: 'white', borderRadius: 14, padding: 14, marginBottom: 10,
    shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  campaignHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  channelIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  campaignName: { fontSize: 15, fontWeight: '600', color: '#0f172a' },
  campaignChannel: { fontSize: 12, color: '#64748b', textTransform: 'capitalize', marginTop: 2 },
  statusTag: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '500', textTransform: 'capitalize' },
  campaignStats: { flexDirection: 'row', marginTop: 14, paddingTop: 14, borderTopWidth: 1, borderTopColor: '#f1f5f9' },
  campaignStat: { flex: 1, alignItems: 'center' },
  campaignStatValue: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  campaignStatLabel: { fontSize: 11, color: '#94a3b8', marginTop: 2 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: 'white', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#0f172a' },
  aiActionRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  aiActionChip: { backgroundColor: '#f8fafc', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: '#e2e8f0' },
  aiActionActive: { backgroundColor: '#f0f7ff', borderColor: '#0c90e9' },
  aiActionText: { fontSize: 13, color: '#64748b', fontWeight: '500', textTransform: 'capitalize' },
  aiActionTextActive: { color: '#0c90e9' },
  runButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: '#0c90e9', borderRadius: 12, paddingVertical: 14, marginBottom: 16,
  },
  runButtonText: { color: 'white', fontSize: 15, fontWeight: '600' },
  aiResultContainer: { gap: 10 },
  aiResultItem: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#f8fafc', borderRadius: 10, padding: 12 },
  aiResultText: { fontSize: 14, color: '#334155', flex: 1 },
  aiTextResult: { fontSize: 14, color: '#475569', lineHeight: 22, marginTop: 12, backgroundColor: '#f8fafc', borderRadius: 10, padding: 14 },
  formGroup: { marginBottom: 16 },
  formLabel: { fontSize: 14, fontWeight: '500', color: '#334155', marginBottom: 6 },
  formInput: {
    backgroundColor: '#f8fafc', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12,
    fontSize: 15, color: '#0f172a', borderWidth: 1, borderColor: '#e2e8f0',
  },
  createButton: { backgroundColor: '#0c90e9', borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  createButtonText: { color: 'white', fontSize: 16, fontWeight: '600' },
})
