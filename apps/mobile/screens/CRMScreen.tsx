import { useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  Modal,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { generateCRMSuggestion } from '../lib/groq'

interface CRMContact {
  id: string
  name: string
  email: string
  company: string
  stage: 'lead' | 'prospect' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won'
  value: number
  source: string
  tags: string[]
}

const STAGES = ['lead', 'prospect', 'qualified', 'proposal', 'negotiation', 'closed_won'] as const

const STAGE_COLORS: Record<string, string> = {
  lead: '#3b82f6',
  prospect: '#f59e0b',
  qualified: '#8b5cf6',
  proposal: '#0c90e9',
  negotiation: '#f97316',
  closed_won: '#22c55e',
}

const MOCK_CONTACTS: CRMContact[] = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@techcorp.io', company: 'TechCorp', stage: 'proposal', value: 12500, source: 'Email', tags: ['enterprise', 'saas'] },
  { id: '2', name: 'Marcus Williams', email: 'marcus@growth.co', company: 'GrowthCo', stage: 'qualified', value: 8200, source: 'WhatsApp', tags: ['startup'] },
  { id: '3', name: 'Aisha Patel', email: 'aisha@innovate.com', company: 'InnovateLabs', stage: 'negotiation', value: 24000, source: 'LinkedIn', tags: ['enterprise', 'fintech'] },
  { id: '4', name: 'James O\'Brien', email: 'james@startup.io', company: 'StartupIO', stage: 'lead', value: 5400, source: 'Telegram', tags: ['startup'] },
  { id: '5', name: 'Elena Rodriguez', email: 'elena@global.co', company: 'GlobalCo', stage: 'prospect', value: 15800, source: 'Direct', tags: ['enterprise'] },
  { id: '6', name: 'David Kim', email: 'david@techflow.com', company: 'TechFlow', stage: 'closed_won', value: 32000, source: 'Email', tags: ['enterprise', 'ai'] },
]

export const CRMScreen = ({ navigation }: any) => {
  const [contacts, setContacts] = useState<CRMContact[]>(MOCK_CONTACTS)
  const [selectedContact, setSelectedContact] = useState<CRMContact | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [activeStage, setActiveStage] = useState<string | null>(null)
  const [aiSuggestion, setAiSuggestion] = useState<{ emailDraft: string; closeScore: number; nextAction: string } | null>(null)
  const [loadingAI, setLoadingAI] = useState(false)
  const [newContact, setNewContact] = useState({ name: '', email: '', company: '', value: '' })

  const filteredContacts = activeStage
    ? contacts.filter(c => c.stage === activeStage)
    : contacts

  const pipelineCounts = STAGES.reduce((acc, stage) => {
    acc[stage] = contacts.filter(c => c.stage === stage).length
    return acc
  }, {} as Record<string, number>)

  const totalValue = contacts.reduce((sum, c) => sum + c.value, 0)

  const getAISuggestion = async (contact: CRMContact) => {
    setLoadingAI(true)
    setAiSuggestion(null)
    try {
      const result = await generateCRMSuggestion(
        `Contact: ${contact.name}, Company: ${contact.company}, Stage: ${contact.stage}, Value: $${contact.value}, Source: ${contact.source}`
      )
      setAiSuggestion(result)
    } catch {
      setAiSuggestion({
        emailDraft: `Hi ${contact.name},\n\nI wanted to follow up on our recent conversation about ${contact.company}'s needs. I believe our solution can help you achieve your goals.\n\nAre you available for a quick call this week?\n\nBest regards`,
        closeScore: 65,
        nextAction: 'Schedule a follow-up call to discuss specific requirements.',
      })
    } finally {
      setLoadingAI(false)
    }
  }

  const handleCreateContact = () => {
    if (!newContact.name || !newContact.email) {
      Alert.alert('Error', 'Name and email are required')
      return
    }
    const contact: CRMContact = {
      id: Date.now().toString(),
      name: newContact.name,
      email: newContact.email,
      company: newContact.company || 'N/A',
      stage: 'lead',
      value: parseInt(newContact.value) || 0,
      source: 'Manual',
      tags: [],
    }
    setContacts(prev => [contact, ...prev])
    setShowCreateModal(false)
    setNewContact({ name: '', email: '', company: '', value: '' })
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CRM</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setShowCreateModal(true)}>
          <Ionicons name="add" size={22} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: '#f0f7ff' }]}>
            <Text style={styles.statValue}>{contacts.length}</Text>
            <Text style={styles.statLabel}>Contacts</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#f0fdf4' }]}>
            <Text style={[styles.statValue, { color: '#22c55e' }]}>${(totalValue / 1000).toFixed(1)}K</Text>
            <Text style={styles.statLabel}>Pipeline</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#fef3c7' }]}>
            <Text style={[styles.statValue, { color: '#f59e0b' }]}>
              {contacts.filter(c => c.stage === 'closed_won').length}
            </Text>
            <Text style={styles.statLabel}>Closed</Text>
          </View>
        </View>

        {/* Pipeline View */}
        <Text style={styles.sectionTitle}>Pipeline</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pipelineScroll}>
          {STAGES.map(stage => (
            <TouchableOpacity
              key={stage}
              style={[styles.pipelineStage, activeStage === stage && styles.pipelineStageActive]}
              onPress={() => setActiveStage(activeStage === stage ? null : stage)}
            >
              <View style={[styles.pipelineDot, { backgroundColor: STAGE_COLORS[stage] }]} />
              <Text style={styles.pipelineStageName}>{stage.replace('_', ' ')}</Text>
              <Text style={styles.pipelineCount}>{pipelineCounts[stage]}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Contacts List */}
        <Text style={styles.sectionTitle}>
          Contacts {activeStage ? `(${activeStage})` : ''}
        </Text>
        {filteredContacts.map(contact => (
          <TouchableOpacity
            key={contact.id}
            style={styles.contactCard}
            onPress={() => { setSelectedContact(contact); getAISuggestion(contact) }}
          >
            <View style={styles.contactHeader}>
              <View style={[styles.contactAvatar, { backgroundColor: `${STAGE_COLORS[contact.stage]}20` }]}>
                <Text style={[styles.contactAvatarText, { color: STAGE_COLORS[contact.stage] }]}>
                  {contact.name.charAt(0)}
                </Text>
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactCompany}>{contact.company}</Text>
              </View>
              <View style={styles.contactRight}>
                <Text style={styles.contactValue}>${contact.value.toLocaleString()}</Text>
                <View style={[styles.stageTag, { backgroundColor: `${STAGE_COLORS[contact.stage]}15` }]}>
                  <View style={[styles.stageDot, { backgroundColor: STAGE_COLORS[contact.stage] }]} />
                  <Text style={[styles.stageText, { color: STAGE_COLORS[contact.stage] }]}>
                    {contact.stage.replace('_', ' ')}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Contact Detail Modal */}
      {selectedContact && (
        <Modal visible={true} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{selectedContact.name}</Text>
                <TouchableOpacity onPress={() => { setSelectedContact(null); setAiSuggestion(null) }}>
                  <Ionicons name="close" size={24} color="#64748b" />
                </TouchableOpacity>
              </View>
              <ScrollView>
                <Text style={styles.modalCompany}>{selectedContact.company} · {selectedContact.email}</Text>
                <View style={[styles.stageTag, { backgroundColor: `${STAGE_COLORS[selectedContact.stage]}15`, alignSelf: 'flex-start', marginTop: 12 }]}>
                  <View style={[styles.stageDot, { backgroundColor: STAGE_COLORS[selectedContact.stage] }]} />
                  <Text style={[styles.stageText, { color: STAGE_COLORS[selectedContact.stage] }]}>
                    {selectedContact.stage.replace('_', ' ')}
                  </Text>
                </View>

                {/* AI Suggestion */}
                <View style={styles.aiSection}>
                  <View style={styles.aiSectionHeader}>
                    <Ionicons name="sparkles" size={18} color="#0c90e9" />
                    <Text style={styles.aiSectionTitle}>AI Suggestion</Text>
                    {loadingAI && <Ionicons name="sync" size={16} color="#0c90e9" />}
                  </View>
                  {aiSuggestion ? (
                    <>
                      <View style={styles.scoreContainer}>
                        <Text style={styles.scoreLabel}>Close Score</Text>
                        <Text style={styles.scoreValue}>{aiSuggestion.closeScore}%</Text>
                      </View>
                      <Text style={styles.aiLabel}>Next Action</Text>
                      <Text style={styles.aiText}>{aiSuggestion.nextAction}</Text>
                      <Text style={styles.aiLabel}>Email Draft</Text>
                      <Text style={[styles.aiText, { fontStyle: 'italic' }]}>{aiSuggestion.emailDraft}</Text>
                    </>
                  ) : (
                    <Text style={styles.aiLoading}>Analyzing contact...</Text>
                  )}
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      )}

      {/* Create Contact Modal */}
      <Modal visible={showCreateModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Contact</Text>
              <TouchableOpacity onPress={() => setShowCreateModal(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Name *</Text>
              <TextInput style={styles.formInput} value={newContact.name} onChangeText={v => setNewContact(p => ({ ...p, name: v }))} placeholder="John Doe" placeholderTextColor="#94a3b8" />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Email *</Text>
              <TextInput style={styles.formInput} value={newContact.email} onChangeText={v => setNewContact(p => ({ ...p, email: v }))} placeholder="john@company.com" placeholderTextColor="#94a3b8" keyboardType="email-address" autoCapitalize="none" />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Company</Text>
              <TextInput style={styles.formInput} value={newContact.company} onChangeText={v => setNewContact(p => ({ ...p, company: v }))} placeholder="Acme Corp" placeholderTextColor="#94a3b8" />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Deal Value ($)</Text>
              <TextInput style={styles.formInput} value={newContact.value} onChangeText={v => setNewContact(p => ({ ...p, value: v }))} placeholder="10000" placeholderTextColor="#94a3b8" keyboardType="numeric" />
            </View>
            <TouchableOpacity style={styles.createButton} onPress={handleCreateContact}>
              <Text style={styles.createButtonText}>Create Contact</Text>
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
  addButton: {
    width: 36, height: 36, borderRadius: 10, backgroundColor: '#0c90e9',
    justifyContent: 'center', alignItems: 'center',
  },
  content: { padding: 16 },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  statCard: { flex: 1, borderRadius: 16, padding: 16, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: 'bold', color: '#0c90e9' },
  statLabel: { fontSize: 12, color: '#64748b', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a', marginBottom: 12 },
  pipelineScroll: { marginBottom: 24 },
  pipelineStage: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'white',
    borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, marginRight: 10,
    borderWidth: 1.5, borderColor: 'transparent', gap: 8,
  },
  pipelineStageActive: { borderColor: '#0c90e9', backgroundColor: '#f0f7ff' },
  pipelineDot: { width: 8, height: 8, borderRadius: 4 },
  pipelineStageName: { fontSize: 13, color: '#334155', fontWeight: '500', textTransform: 'capitalize' },
  pipelineCount: { fontSize: 13, fontWeight: '600', color: '#0c90e9' },
  contactCard: {
    backgroundColor: 'white', borderRadius: 14, padding: 14, marginBottom: 10,
    shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  contactHeader: { flexDirection: 'row', alignItems: 'center' },
  contactAvatar: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  contactAvatarText: { fontSize: 18, fontWeight: 'bold' },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 15, fontWeight: '600', color: '#0f172a' },
  contactCompany: { fontSize: 12, color: '#64748b', marginTop: 2 },
  contactRight: { alignItems: 'flex-end' },
  contactValue: { fontSize: 14, fontWeight: '600', color: '#0f172a', marginBottom: 4 },
  stageTag: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, gap: 4 },
  stageDot: { width: 6, height: 6, borderRadius: 3 },
  stageText: { fontSize: 11, fontWeight: '500', textTransform: 'capitalize' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: 'white', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: 24, maxHeight: '80%',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#0f172a' },
  modalCompany: { fontSize: 14, color: '#64748b' },
  aiSection: {
    backgroundColor: '#f8fafc', borderRadius: 16, padding: 16, marginTop: 20,
    borderWidth: 1, borderColor: '#e2e8f0',
  },
  aiSectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  aiSectionTitle: { fontSize: 15, fontWeight: '600', color: '#0f172a', flex: 1 },
  scoreContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  scoreLabel: { fontSize: 14, color: '#64748b' },
  scoreValue: { fontSize: 28, fontWeight: 'bold', color: '#0c90e9' },
  aiLabel: { fontSize: 13, fontWeight: '600', color: '#334155', marginTop: 12, marginBottom: 4 },
  aiText: { fontSize: 14, color: '#475569', lineHeight: 22 },
  aiLoading: { fontSize: 14, color: '#94a3b8', textAlign: 'center', paddingVertical: 16 },
  formGroup: { marginBottom: 16 },
  formLabel: { fontSize: 14, fontWeight: '500', color: '#334155', marginBottom: 6 },
  formInput: {
    backgroundColor: '#f8fafc', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12,
    fontSize: 15, color: '#0f172a', borderWidth: 1, borderColor: '#e2e8f0',
  },
  createButton: {
    backgroundColor: '#0c90e9', borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8,
  },
  createButtonText: { color: 'white', fontSize: 16, fontWeight: '600' },
})
