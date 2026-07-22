import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  UserGroupIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  PhoneIcon,
  BuildingOfficeIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { useAppStore } from '../store/useAppStore'
import { clsx } from 'clsx'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

const stages = [
  { id: 'lead', name: 'Leads', color: 'bg-metallic-100', count: 45 },
  { id: 'prospect', name: 'Prospects', color: 'bg-primary-100', count: 28 },
  { id: 'qualified', name: 'Qualified', color: 'bg-blue-100', count: 15 },
  { id: 'proposal', name: 'Proposal', color: 'bg-purple-100', count: 8 },
  { id: 'negotiation', name: 'Negotiation', color: 'bg-warning-100', count: 5 },
  { id: 'closed_won', name: 'Closed Won', color: 'bg-success-100', count: 12 },
]

const contacts = [
  {
    id: 1,
    name: 'TechCorp Inc.',
    contact: 'John Smith',
    email: 'john@techcorp.com',
    phone: '+1 234 567 890',
    value: 45000,
    stage: 'proposal',
    lastActivity: '2 days ago',
  },
  {
    id: 2,
    name: 'Digital Solutions',
    contact: 'Sarah Johnson',
    email: 'sarah@digitalsolutions.com',
    phone: '+1 234 567 891',
    value: 28000,
    stage: 'qualified',
    lastActivity: '1 day ago',
  },
  {
    id: 3,
    name: 'Global Enterprises',
    contact: 'Mike Brown',
    email: 'mike@globalent.com',
    phone: '+1 234 567 892',
    value: 75000,
    stage: 'negotiation',
    lastActivity: '3 hours ago',
  },
  {
    id: 4,
    name: 'StartUp Labs',
    contact: 'Emily Davis',
    email: 'emily@startuplabs.io',
    phone: '+1 234 567 893',
    value: 12000,
    stage: 'lead',
    lastActivity: '5 days ago',
  },
  {
    id: 5,
    name: 'Innovate Tech',
    contact: 'David Wilson',
    email: 'david@innovatetech.com',
    phone: '+1 234 567 894',
    value: 52000,
    stage: 'prospect',
    lastActivity: '1 week ago',
  },
]

export const CRM = () => {
  const [view, setView] = useState<'pipeline' | 'list'>('pipeline')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const getStageColor = (stageId: string) => {
    return stages.find((s) => s.id === stageId)?.color || 'bg-metallic-100'
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-metallic-900">CRM</h1>
          <p className="text-metallic-500 mt-1">
            Manage your customer relationships and sales pipeline.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-metallic-100 rounded-lg p-1">
            <button
              onClick={() => setView('pipeline')}
              className={clsx(
                'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                view === 'pipeline' ? 'bg-white text-metallic-900 shadow-sm' : 'text-metallic-500'
              )}
            >
              Pipeline
            </button>
            <button
              onClick={() => setView('list')}
              className={clsx(
                'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                view === 'list' ? 'bg-white text-metallic-900 shadow-sm' : 'text-metallic-500'
              )}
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
              <span className="text-2xl font-bold text-metallic-700">{stage.count}</span>
            </div>
            <p className="text-sm font-medium text-metallic-600">{stage.name}</p>
          </Card>
        ))}
      </motion.div>

      {/* Pipeline View */}
      {view === 'pipeline' && (
        <motion.div variants={item}>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {stages.map((stage) => (
              <div key={stage.id} className="flex-shrink-0 w-72">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-metallic-900">{stage.name}</h3>
                  <Badge variant="info">{stage.count}</Badge>
                </div>
                <div className="space-y-3">
                  {contacts
                    .filter((c) => c.stage === stage.id)
                    .map((contact) => (
                      <Card key={contact.id} hover padding="sm">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-metallic-900">{contact.name}</h4>
                        </div>
                        <p className="text-sm text-metallic-500 mb-2">{contact.contact}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary-600">
                            ${contact.value.toLocaleString()}
                          </span>
                          <span className="text-xs text-metallic-400">{contact.lastActivity}</span>
                        </div>
                      </Card>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* List View */}
      {view === 'list' && (
        <motion.div variants={item}>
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
                  {contacts.map((contact) => (
                    <tr key={contact.id} className="hover:bg-metallic-50">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <BuildingOfficeIcon className="w-5 h-5 text-primary-600" />
                          </div>
                          <span className="font-medium text-metallic-900">{contact.name}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <p className="text-metallic-900">{contact.contact}</p>
                        <p className="text-sm text-metallic-500">{contact.email}</p>
                      </td>
                      <td className="py-4 font-semibold text-primary-600">
                        ${contact.value.toLocaleString()}
                      </td>
                      <td className="py-4">
                        <Badge variant="info">
                          {stages.find((s) => s.id === contact.stage)?.name}
                        </Badge>
                      </td>
                      <td className="py-4 text-metallic-500 text-sm">{contact.lastActivity}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <EnvelopeIcon className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <PhoneIcon className="w-4 h-4" />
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

      {/* Create Contact Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Add New Contact"
      >
        <div className="space-y-4">
          <Input label="Company Name" placeholder="Acme Corp" />
          <Input label="Contact Person" placeholder="John Doe" />
          <Input label="Email" type="email" placeholder="john@acme.com" />
          <Input label="Phone" type="tel" placeholder="+1 234 567 890" />
          <Input label="Deal Value" type="number" placeholder="50000" />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button>Add Contact</Button>
          </div>
        </div>
      </Modal>
    </motion.div>
  )
}
