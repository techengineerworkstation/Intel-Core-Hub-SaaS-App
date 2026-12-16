import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  PlusIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
  SparklesIcon,
  ArrowPathIcon,
  PencilIcon,
  TrashIcon,
  XMarkIcon,
  InboxIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { generateCRMSuggestion, type CRMSuggestion } from '../lib/groq'
import { supabase } from '../lib/supabase'
import { useAppStore } from '../store/useAppStore'
import { clsx } from 'clsx'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.03 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

type Stage = 'lead' | 'prospect' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost'

const stages: { id: Stage; name: string; color: string }[] = [
  { id: 'lead', name: 'Leads', color: 'bg-metallic-100' },
  { id: 'prospect', name: 'Prospects', color: 'bg-primary-100' },
  { id: 'qualified', name: 'Qualified', color: 'bg-blue-100' },
  { id: 'proposal', name: 'Proposal', color: 'bg-purple-100' },
  { id: 'negotiation', name: 'Negotiation', color: 'bg-warning-100' },
  { id: 'closed_won', name: 'Closed Won', color: 'bg-success-100' },
  { id: 'closed_lost', name: 'Closed Lost', color: 'bg-error-100' },
]

const stageLabels: Record<Stage, string> = {
  lead: 'Lead',
  prospect: 'Prospect',
  qualified: 'Qualified',
  proposal: 'Proposal',
  negotiation: 'Negotiation',
  closed_won: 'Closed Won',
  closed_lost: 'Closed Lost',
}

export const CRM = () => {
  const { user, crmContacts, setCrmContacts, addCrmContact, updateCrmContact, removeCrmContact } = useAppStore()
  const [view, setView] = useState<'pipeline' | 'list'>('pipeline')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isSuggestModalOpen, setIsSuggestModalOpen] = useState(false)
  const [selectedContact, setSelectedContact] = useState<any | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [suggestion, setSuggestion] = useState<CRMSuggestion | null>(null)
  const [suggestionLoading, setSuggestionLoading] = useState(false)
  const [loading, setLoading] = useState(true)
  const [newContact, setNewContact] = useState({ company: '', name: '', email: '', phone: '', value: '', stage: 'lead' as Stage })

  const formatNaira = (value: number | null) => {
    if (value === null || value === undefined) return '—'
    return `₦${value.toLocaleString()}`
  }

  useEffect(() => {
    loadContacts()
  }, [user])

  const loadContacts = async () => {
    if (!user) {
      setLoading(false)
      return
    }
    try {
      const { data, error } = await supabase
        .from('crm_contacts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setCrmContacts((data || []) as any)
    } catch (err) {
      console.error('Failed to load CRM contacts', err)
    } finally {
      setLoading(false)
    }
  }

  const contacts = crmContacts

  const filteredContacts = contacts.filter(
    (c: any) =>
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.email || '').toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStageCounts = useCallback(() => {
    const counts: Record<string, number> = {}
    stages.forEach((s) => (counts[s.id] = 0))
    contacts.forEach((c: any) => (counts[c.stage] = (counts[c.stage] || 0) + 1))
    return counts
  }, [contacts])

  const stageCounts = getStageCounts()

  const totalValue = contacts.reduce((sum: number, c: any) => sum + (Number(c.value) || 0), 0)

  const handleAddContact = async () => {
    if (!newContact.company || !newContact.name || !user) return
    setLoading(true)
    try {
      const { data, error } = await (supabase.from('crm_contacts') as any)
        .insert({
          user_id: user.id,
          company: newContact.company,
          full_name: newContact.name,
          email: newContact.email || null,
          phone: newContact.phone || null,
          value: Number(newContact.value) || 0,
          stage: newContact.stage,
          source: 'manual',
        })
        .select()
        .single()

      if (error) throw error
      setCrmContacts([...crmContacts, (data || {})] as any)
      setNewContact({ company: '', name: '', email: '', phone: '', value: '', stage: 'lead' })
      setIsCreateModalOpen(false)
    } catch (err: any) {
      alert(err.message || 'Failed to add contact')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteContact = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contact?')) return
    setLoading(true)
    try {
      const { error } = await supabase.from('crm_contacts').delete().eq('id', id).eq('user_id', user!.id)
      if (error) throw error
      setCrmContacts(crmContacts.filter((c: any) => c.id !== id) as any)
    } catch (err: any) {
      alert(err.message || 'Failed to delete contact')
    } finally {
      setLoading(false)
    }
  }

  const handleMoveStage = async (contactId: string, newStage: Stage) => {
    try {
      const { error } = await (supabase.from('crm_contacts') as any)
        .update({ stage: newStage } as any)
        .eq('id', contactId)
        .eq('user_id', user!.id)
      if (error) throw error
      setCrmContacts(
        crmContacts.map((c: any) => (c.id === contactId ? { ...c, stage: newStage } : c)) as any,
      )
    } catch (err: any) {
      alert(err.message || 'Failed to update stage')
    }
  }

  const handleAISuggestion = async (contact: any) => {
    setSelectedContact(contact)
    setIsSuggestModalOpen(true)
    setSuggestionLoading(true)
    setSuggestion(null)
    try {
      const result = await generateCRMSuggestion(
        `Company: ${contact.company}, Contact: ${contact.full_name}, Email: ${contact.email}, Deal Value: ${formatNaira(contact.value)}, Current Stage: ${contact.stage}`,
      )
      setSuggestion(result)
    } catch {
      setSuggestion({
        emailDraft: `Hi ${contact.full_name},\n\nI wanted to follow up on our conversation about ${contact.company}'s needs. I believe our platform can help streamline your operations.\n\nWould you be available for a 15-minute call this week?\n\nBest regards`,
        closeScore: 62,
        nextAction: 'Schedule a discovery call to identify specific pain points.',
      })
    } finally {
      setSuggestionLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-metallic-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-metallic-500">Loading your CRM data...</p>
        </div>
      </div>
    )
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-metallic-900">CRM</h1>
          <p className="text-metallic-500 mt-1">
            Manage your customer relationships and sales pipeline. Figures appear as you add your contacts.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-metallic-100 rounded-lg p-1">
            <button
              onClick={() => setView('pipeline')}
              className={clsx('px-4 py-2 text-sm font-medium rounded-md transition-colors', view === 'pipeline' ? 'bg-white text-metallic-900 shadow-sm' : 'text-metallic-500')}
            >
              Pipeline
            </button>
            <button
              onClick={() => setView('list')}
              className={clsx('px-4 py-2 text-sm font-medium rounded-md transition-colors', view === 'list' ? 'bg-white text-metallic-900 shadow-sm' : 'text-metallic-500')}
            >
              List
            </button>
          </div>
          <Button leftIcon={<PlusIcon className="w-5 h-5" />} onClick={() => setIsCreateModalOpen(true)}>
            Add Contact
          </Button>
        </div>
      </motion.div>

      {/* Empty state */}
      {contacts.length === 0 && (
        <motion.div variants={item}>
          <Card className="bg-metallic-50 border border-metallic-200 p-8 text-center">
            <InboxIcon className="w-16 h-16 mx-auto text-metallic-300 mb-4" />
            <h3 className="text-lg font-semibold text-metallic-900 mb-2">No contacts yet</h3>
            <p className="text-metallic-600 mb-6 max-w-md mx-auto">
              Add your first prospect or customer to begin tracking your sales pipeline. Your pipeline value and stage breakdown will appear here.
            </p>
            <Button leftIcon={<PlusIcon className="w-4 h-4" />} onClick={() => setIsCreateModalOpen(true)}>
              Add Contact
            </Button>
          </Card>
        </motion.div>
      )}

      {contacts.length > 0 && (
        <>
          {/* Pipeline Stats */}
          <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {stages.map((stage) => (
              <Card key={stage.id} className="text-center">
                <div className={clsx('w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center', stage.color)}>
                  <span className="text-2xl font-bold text-metallic-700">{stageCounts[stage.id] || 0}</span>
                </div>
                <p className="text-sm font-medium text-metallic-600">{stage.name}</p>
              </Card>
            ))}
          </motion.div>

          {/* Pipeline Value */}
          <motion.div variants={item}>
            <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-primary-600 font-medium">Total Pipeline Value</p>
                  <p className="text-3xl font-bold text-primary-700 mt-1">{formatNaira(totalValue)}</p>
                </div>
                <Badge variant="primary">{contacts.length} contacts</Badge>
              </div>
            </Card>
          </motion.div>

          {/* Pipeline View */}
          <AnimatePresence mode="wait">
            {view === 'pipeline' && (
              <motion.div key="pipeline" variants={item} initial="hidden" animate="show" exit={{ opacity: 0 }}>
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {stages.map((stage) => (
                    <div key={stage.id} className="flex-shrink-0 w-72">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-metallic-900">{stage.name}</h3>
                        <Badge variant="info">{stageCounts[stage.id] || 0}</Badge>
                      </div>
                      <div className="space-y-3">
                        {contacts
                          .filter((c: any) => c.stage === stage.id)
                          .map((contact) => (
                            <Card key={contact.id} hover padding="sm">
                              <div className="flex items-start justify-between mb-2">
                                <h4 className="font-medium text-metallic-900">{contact.company}</h4>
                                <div className="flex gap-1">
                                  <button onClick={() => handleAISuggestion(contact)} className="p-1 hover:bg-primary-100 rounded" title="AI Suggestion">
                                    <SparklesIcon className="w-4 h-4 text-primary-500" />
                                  </button>
                                  <button onClick={() => handleDeleteContact(contact.id)} className="p-1 hover:bg-error-100 rounded" title="Delete">
                                    <TrashIcon className="w-4 h-4 text-error-400" />
                                  </button>
                                </div>
                              </div>
                              <p className="text-sm text-metallic-500 mb-2">{contact.full_name}</p>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-lg font-bold text-primary-600">{formatNaira((contact as any).value)}</span>
                                <span className="text-xs text-metallic-400">{contact.stage}</span>
                              </div>
                              <div className="flex gap-1 mt-2">
                                {stages
                                  .filter((s) => s.id !== contact.stage)
                                  .slice(0, 2)
                                  .map((s) => (
                                    <button
                                      key={s.id}
                                      onClick={() => handleMoveStage(contact.id, s.id as Stage)}
                                      className="text-xs px-2 py-1 bg-metallic-100 hover:bg-primary-100 text-metallic-600 hover:text-primary-600 rounded transition-colors"
                                    >
                                      → {s.name}
                                    </button>
                                  ))}
                              </div>
                            </Card>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {view === 'list' && (
              <motion.div key="list" variants={item} initial="hidden" animate="show" exit={{ opacity: 0 }}>
                <Card>
                  <div className="flex items-center gap-4 mb-6">
                    <Input
                      placeholder="Search contacts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      leftIcon={<MagnifyingGlassIcon className="w-5 h-5" />}
                      className="flex-1"
                    />
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-sm text-metallic-500 border-b border-metallic-100">
                          <th className="pb-3 font-medium">Company</th>
                          <th className="pb-3 font-medium">Contact</th>
                          <th className="pb-3 font-medium">Value</th>
                          <th className="pb-3 font-medium">Stage</th>
                          <th className="pb-3 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-metallic-100">
                        {filteredContacts.map((contact) => (
                          <tr key={contact.id} className="hover:bg-metallic-50">
                            <td className="py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                                  <BuildingOfficeIcon className="w-5 h-5 text-primary-600" />
                                </div>
                                <span className="font-medium text-metallic-900">{contact.company}</span>
                              </div>
                            </td>
                            <td className="py-4">
                              <p className="text-metallic-900">{contact.full_name}</p>
                              <p className="text-sm text-metallic-500">{contact.email || '—'}</p>
                            </td>
                            <td className="py-4 font-semibold text-primary-600">{formatNaira((contact as any).value)}</td>
                            <td className="py-4">
                              <Badge variant="info">{stageLabels[contact.stage as Stage] || contact.stage}</Badge>
                            </td>
                            <td className="py-4">
                              <div className="flex items-center gap-1">
                                <Button variant="ghost" size="sm" onClick={() => handleAISuggestion(contact)}>
                                  <SparklesIcon className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDeleteContact(contact.id)}>
                                  <TrashIcon className="w-4 h-4 text-error-400" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Create Contact Modal */}
          <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Add New Contact">
            <div className="space-y-4">
              <Input label="Company Name" placeholder="Acme Corp" value={newContact.company} onChange={(e) => setNewContact({ ...newContact, company: e.target.value })} />
              <Input label="Contact Person" placeholder="John Doe" value={newContact.name} onChange={(e) => setNewContact({ ...newContact, name: e.target.value })} />
              <Input label="Email" type="email" placeholder="john@acme.com" value={newContact.email} onChange={(e) => setNewContact({ ...newContact, email: e.target.value })} />
              <Input label="Phone" type="tel" placeholder="+234 800 000 000" value={newContact.phone} onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })} />
              <Input label="Deal Value (₦)" type="number" placeholder="500000" value={newContact.value} onChange={(e) => setNewContact({ ...newContact, value: e.target.value })} />
              <div>
                <label className="block text-sm font-medium text-metallic-700 mb-2">Initial Stage</label>
                <div className="grid grid-cols-3 gap-2">
                  {stages.slice(0, 6).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setNewContact({ ...newContact, stage: s.id })}
                      className={clsx('p-2 border-2 rounded-lg text-sm font-medium transition-all capitalize', newContact.stage === s.id ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-metallic-200 hover:border-metallic-300')}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="ghost" onClick={() => setIsCreateModalOpen(false)}>Cancel</Button>
                <Button onClick={handleAddContact} disabled={loading}>Add Contact</Button>
              </div>
            </div>
          </Modal>

          {/* AI Suggestion Modal */}
          <Modal isOpen={isSuggestModalOpen} onClose={() => setIsSuggestModalOpen(false)} title={`AI Suggestion — ${selectedContact?.company || ''}`} size="lg">
            {suggestionLoading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <ArrowPathIcon className="w-8 h-8 text-primary-500 animate-spin mb-4" />
                <p className="text-metallic-500">Analyzing contact and generating suggestions...</p>
              </div>
            ) : suggestion ? (
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-metallic-600 mb-2">Deal Close Probability</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3 bg-metallic-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${suggestion.closeScore}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className={clsx('h-full rounded-full', suggestion.closeScore >= 70 ? 'bg-success-500' : suggestion.closeScore >= 40 ? 'bg-warning-500' : 'bg-error-500')}
                      />
                    </div>
                    <span className="text-2xl font-bold text-metallic-900">{suggestion.closeScore}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-metallic-600 mb-2">Next Best Action</p>
                  <div className="p-4 bg-primary-50 rounded-xl border border-primary-200">
                    <p className="text-metallic-800">{suggestion.nextAction}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-metallic-600 mb-2">Suggested Follow-Up Email</p>
                  <div className="p-4 bg-metallic-50 rounded-xl border border-metallic-200">
                    <pre className="text-sm text-metallic-700 whitespace-pre-wrap font-sans">{suggestion.emailDraft}</pre>
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="ghost" onClick={() => setIsSuggestModalOpen(false)}>Close</Button>
                  <Button>Send Email</Button>
                </div>
              </div>
            ) : null}
          </Modal>
        </>
      )}
    </motion.div>
  )
}
