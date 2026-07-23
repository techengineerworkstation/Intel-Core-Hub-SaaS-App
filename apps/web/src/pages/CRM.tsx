import { useState, useCallback } from 'react'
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
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { generateCRMSuggestion, type CRMSuggestion } from '../lib/groq'
import { clsx } from 'clsx'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.03 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

type Stage = 'lead' | 'prospect' | 'qualified' | 'proposal' | 'negotiation' | 'closed_won'

const stages: { id: Stage; name: string; color: string }[] = [
  { id: 'lead', name: 'Leads', color: 'bg-metallic-100' },
  { id: 'prospect', name: 'Prospects', color: 'bg-primary-100' },
  { id: 'qualified', name: 'Qualified', color: 'bg-blue-100' },
  { id: 'proposal', name: 'Proposal', color: 'bg-purple-100' },
  { id: 'negotiation', name: 'Negotiation', color: 'bg-warning-100' },
  { id: 'closed_won', name: 'Closed Won', color: 'bg-success-100' },
]

interface Contact {
  id: number
  company: string
  name: string
  email: string
  phone: string
  value: number
  stage: Stage
  lastActivity: string
}

const initialContacts: Contact[] = [
  { id: 1, company: 'TechCorp Inc.', name: 'John Smith', email: 'john@techcorp.com', phone: '+1 234 567 890', value: 45000, stage: 'proposal', lastActivity: '2 days ago' },
  { id: 2, company: 'Digital Solutions', name: 'Sarah Johnson', email: 'sarah@digitalsolutions.com', phone: '+1 234 567 891', value: 28000, stage: 'qualified', lastActivity: '1 day ago' },
  { id: 3, company: 'Global Enterprises', name: 'Mike Brown', email: 'mike@globalent.com', phone: '+1 234 567 892', value: 75000, stage: 'negotiation', lastActivity: '3 hours ago' },
  { id: 4, company: 'StartUp Labs', name: 'Emily Davis', email: 'emily@startuplabs.io', phone: '+1 234 567 893', value: 12000, stage: 'lead', lastActivity: '5 days ago' },
  { id: 5, company: 'Innovate Tech', name: 'David Wilson', email: 'david@innovatetech.com', phone: '+1 234 567 894', value: 52000, stage: 'prospect', lastActivity: '1 week ago' },
]

export const CRM = () => {
  const [view, setView] = useState<'pipeline' | 'list'>('pipeline')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isSuggestModalOpen, setIsSuggestModalOpen] = useState(false)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [contacts, setContacts] = useState<Contact[]>(initialContacts)
  const [suggestion, setSuggestion] = useState<CRMSuggestion | null>(null)
  const [suggestionLoading, setSuggestionLoading] = useState(false)
  const [newContact, setNewContact] = useState({ company: '', name: '', email: '', phone: '', value: '', stage: 'lead' as Stage })

  const filteredContacts = contacts.filter(
    (c) =>
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStageCounts = useCallback(() => {
    const counts: Record<string, number> = {}
    stages.forEach((s) => (counts[s.id] = 0))
    contacts.forEach((c) => (counts[c.stage] = (counts[c.stage] || 0) + 1))
    return counts
  }, [contacts])

  const stageCounts = getStageCounts()

  const totalValue = contacts.reduce((sum, c) => sum + c.value, 0)

  const handleAddContact = () => {
    if (!newContact.company || !newContact.name) return
    setContacts((prev) => [
      ...prev,
      {
        id: Date.now(),
        company: newContact.company,
        name: newContact.name,
        email: newContact.email,
        phone: newContact.phone,
        value: parseInt(newContact.value) || 0,
        stage: newContact.stage,
        lastActivity: 'Just now',
      },
    ])
    setNewContact({ company: '', name: '', email: '', phone: '', value: '', stage: 'lead' })
    setIsCreateModalOpen(false)
  }

  const handleDeleteContact = (id: number) => {
    setContacts((prev) => prev.filter((c) => c.id !== id))
  }

  const handleMoveStage = (contactId: number, newStage: Stage) => {
    setContacts((prev) => prev.map((c) => (c.id === contactId ? { ...c, stage: newStage, lastActivity: 'Just now' } : c)))
  }

  const handleAISuggestion = async (contact: Contact) => {
    setSelectedContact(contact)
    setIsSuggestModalOpen(true)
    setSuggestionLoading(true)
    setSuggestion(null)
    try {
      const result = await generateCRMSuggestion(
        `Company: ${contact.company}, Contact: ${contact.name}, Email: ${contact.email}, Deal Value: $${contact.value.toLocaleString()}, Current Stage: ${contact.stage}`,
      )
      setSuggestion(result)
    } catch {
      setSuggestion({
        emailDraft: `Hi ${contact.name},\n\nI wanted to follow up on our conversation about ${contact.company}'s needs. I believe our platform can help streamline your operations.\n\nWould you be available for a 15-minute call this week?\n\nBest regards`,
        closeScore: 62,
        nextAction: 'Schedule a discovery call to identify specific pain points.',
      })
    } finally {
      setSuggestionLoading(false)
    }
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-metallic-900">CRM</h1>
          <p className="text-metallic-500 mt-1">Manage your customer relationships and sales pipeline.</p>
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
        <Card className="bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-600 font-medium">Total Pipeline Value</p>
              <p className="text-3xl font-bold text-primary-700 mt-1">${totalValue.toLocaleString()}</p>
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
                      .filter((c) => c.stage === stage.id)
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
                          <p className="text-sm text-metallic-500 mb-2">{contact.name}</p>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-lg font-bold text-primary-600">${contact.value.toLocaleString()}</span>
                            <span className="text-xs text-metallic-400">{contact.lastActivity}</span>
                          </div>
                          {/* Stage navigation buttons */}
                          <div className="flex gap-1 mt-2">
                            {stages
                              .filter((s) => s.id !== contact.stage)
                              .slice(0, 2)
                              .map((s) => (
                                <button
                                  key={s.id}
                                  onClick={() => handleMoveStage(contact.id, s.id)}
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
                      <th className="pb-3 font-medium">Last Activity</th>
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
                          <p className="text-metallic-900">{contact.name}</p>
                          <p className="text-sm text-metallic-500">{contact.email}</p>
                        </td>
                        <td className="py-4 font-semibold text-primary-600">${contact.value.toLocaleString()}</td>
                        <td className="py-4">
                          <Badge variant="info">{stages.find((s) => s.id === contact.stage)?.name}</Badge>
                        </td>
                        <td className="py-4 text-metallic-500 text-sm">{contact.lastActivity}</td>
                        <td className="py-4">
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm" onClick={() => handleAISuggestion(contact)}>
                              <SparklesIcon className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <EnvelopeIcon className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <PhoneIcon className="w-4 h-4" />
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
          <Input label="Company Name" placeholder="Acme Corp" value={newContact.company} onChange={(e) => setNewContact((p) => ({ ...p, company: e.target.value }))} />
          <Input label="Contact Person" placeholder="John Doe" value={newContact.name} onChange={(e) => setNewContact((p) => ({ ...p, name: e.target.value }))} />
          <Input label="Email" type="email" placeholder="john@acme.com" value={newContact.email} onChange={(e) => setNewContact((p) => ({ ...p, email: e.target.value }))} />
          <Input label="Phone" type="tel" placeholder="+1 234 567 890" value={newContact.phone} onChange={(e) => setNewContact((p) => ({ ...p, phone: e.target.value }))} />
          <Input label="Deal Value" type="number" placeholder="50000" value={newContact.value} onChange={(e) => setNewContact((p) => ({ ...p, value: e.target.value }))} />
          <div>
            <label className="block text-sm font-medium text-metallic-700 mb-2">Initial Stage</label>
            <div className="grid grid-cols-3 gap-2">
              {stages.slice(0, 3).map((s) => (
                <button
                  key={s.id}
                  onClick={() => setNewContact((p) => ({ ...p, stage: s.id }))}
                  className={clsx('p-2 border-2 rounded-lg text-sm font-medium transition-all', newContact.stage === s.id ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-metallic-200 hover:border-metallic-300')}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsCreateModalOpen(false)}>Cancel</Button>
            <Button onClick={handleAddContact}>Add Contact</Button>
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
            {/* Close Score */}
            <div>
              <p className="text-sm font-medium text-metallic-600 mb-2">Deal Close Probability</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-3 bg-metallic-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${suggestion.closeScore}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={clsx(
                      'h-full rounded-full',
                      suggestion.closeScore >= 70 ? 'bg-success-500' : suggestion.closeScore >= 40 ? 'bg-warning-500' : 'bg-error-500',
                    )}
                  />
                </div>
                <span className="text-2xl font-bold text-metallic-900">{suggestion.closeScore}%</span>
              </div>
            </div>

            {/* Next Action */}
            <div>
              <p className="text-sm font-medium text-metallic-600 mb-2">Next Best Action</p>
              <div className="p-4 bg-primary-50 rounded-xl border border-primary-200">
                <p className="text-metallic-800">{suggestion.nextAction}</p>
              </div>
            </div>

            {/* Email Draft */}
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
    </motion.div>
  )
}
