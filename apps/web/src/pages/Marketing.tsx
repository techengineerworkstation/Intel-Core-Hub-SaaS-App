import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  EnvelopeIcon,
  ChatBubbleLeftIcon,
  PaperAirplaneIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  SparklesIcon,
  ArrowPathIcon,
  XMarkIcon,
  InboxIcon,
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { generateMarketingContent } from '../lib/groq'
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

type MarketingTab = 'email' | 'whatsapp' | 'telegram' | 'social'

const tabs: { id: MarketingTab; name: string; icon: any }[] = [
  { id: 'email', name: 'Email', icon: EnvelopeIcon },
  { id: 'whatsapp', name: 'WhatsApp', icon: ChatBubbleLeftIcon },
  { id: 'telegram', name: 'Telegram', icon: PaperAirplaneIcon },
  { id: 'social', name: 'Social Media', icon: FunnelIcon },
]

const formatNaira = (value: number | null) => {
  if (value === null || value === undefined) return '—'
  return `₦${value.toLocaleString()}`
}

export const Marketing = () => {
  const { user, campaigns, setCampaigns, contacts, setContacts, addContact } = useAppStore()
  const [activeTab, setActiveTab] = useState<MarketingTab>('email')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isAIModalOpen, setIsAIModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [aiAction, setAiAction] = useState<'subjects' | 'content' | 'analysis'>('subjects')
  const [aiContext, setAiContext] = useState('')
  const [aiResult, setAiResult] = useState<{ subjectLines?: string[]; content?: string; analysis?: string } | null>(null)
  const [aiLoading, setAiLoading] = useState(false)
  const [campaignName, setCampaignName] = useState('')
  const [campaignType, setCampaignType] = useState<MarketingTab | ''>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMarketingData()
  }, [user])

  const loadMarketingData = async () => {
    if (!user) {
      setLoading(false)
      return
    }
    try {
      const [campRes, contactRes] = await Promise.all([
        supabase.from('marketing_campaigns').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
        supabase.from('marketing_contacts').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      ])
      if (campRes.error) throw campRes.error
      if (contactRes.error) throw contactRes.error
      setCampaigns((campRes.data || []) as any)
      setContacts((contactRes.data || []) as any)
    } catch (err) {
      console.error('Failed to load marketing data', err)
    } finally {
      setLoading(false)
    }
  }

  const campaignList = campaigns
  const contactList = contacts

  const totalContacts = contactList.length
  const totalSent = campaignList.reduce((sum: number, c: any) => sum + (Number(c.metrics?.sent || 0)), 0)
  const totalOpened = campaignList.reduce((sum: number, c: any) => sum + (Number(c.metrics?.opened || 0)), 0)

  const emailTemplates = campaignList.filter((c: any) => c.type === 'email')
  const whatsappContacts = contactList.filter((c: any) => c.phone)

  const handleAIGenerate = async () => {
    setAiLoading(true)
    setAiResult(null)
    try {
      const result = await generateMarketingContent(aiAction, aiContext || 'Enterprise SaaS platform, targeting tech companies, Q4 campaign')
      setAiResult(result)
    } catch {
      if (aiAction === 'subjects') {
        setAiResult({ subjectLines: ["Don't miss out — exclusive offer inside", "Your business deserves better tools", "Quick question about your growth goals", "New AI Assistance Engine Driven features launched", "See how others are getting 3x results"] })
      } else if (aiAction === 'content') {
        setAiResult({ content: 'Discover how IntelCore can transform your business with AI Assistance Engine Driven analytics, automated marketing, and intelligent CRM — all in one platform.' })
      } else {
        setAiResult({ analysis: 'Your email campaigns are performing above industry average. Consider A/B testing subject lines and send times for further optimization.' })
      }
    } finally {
      setAiLoading(false)
    }
  }

  const handleAddCampaign = async () => {
    if (!campaignName || !campaignType || !user) return
    setLoading(true)
    try {
      const { data, error } = await (supabase.from('marketing_campaigns') as any)
        .insert({
          user_id: user.id,
          service_id: '', // will be set when linked to a service
          name: campaignName,
          type: campaignType,
          channels: [campaignType],
          status: 'draft',
          metrics: {},
        })
        .select()
        .single()
      if (error) throw error
      setCampaigns([...campaigns, (data || {})] as any)
      setCampaignName('')
      setCampaignType('')
      setIsCreateModalOpen(false)
    } catch (err: any) {
      alert(err.message || 'Failed to create campaign')
    } finally {
      setLoading(false)
    }
  }

  const handleAddContact = async () => {
    // placeholder; contacts added via campaign
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-metallic-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-metallic-500">Loading your marketing data...</p>
        </div>
      </div>
    )
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-metallic-900">Marketing Hub</h1>
          <p className="text-metallic-500 mt-1">
            Manage your multi-channel marketing campaigns. Figures appear as you add campaigns and contacts.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" leftIcon={<SparklesIcon className="w-5 h-5" />} onClick={() => setIsAIModalOpen(true)}>
            AI Content
          </Button>
          <Button leftIcon={<PlusIcon className="w-5 h-5" />} onClick={() => setIsCreateModalOpen(true)}>
            Create Campaign
          </Button>
        </div>
      </motion.div>

      {/* Empty state */}
      {campaignList.length === 0 && contactList.length === 0 && (
        <motion.div variants={item}>
          <Card className="bg-metallic-50 border border-metallic-200 p-8 text-center">
            <InboxIcon className="w-16 h-16 mx-auto text-metallic-300 mb-4" />
            <h3 className="text-lg font-semibold text-metallic-900 mb-2">No marketing data yet</h3>
            <p className="text-metallic-600 mb-6 max-w-md mx-auto">
              Create your first campaign or add contacts to begin tracking sends, opens, and engagement across Email, WhatsApp, Telegram, and Social.
            </p>
            <Button leftIcon={<PlusIcon className="w-4 h-4" />} onClick={() => setIsCreateModalOpen(true)}>
              Create Campaign
            </Button>
          </Card>
        </motion.div>
      )}

      {(campaignList.length > 0 || contactList.length > 0) && (
        <>
          {/* Quick Stats */}
          <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
              <p className="text-primary-100 text-sm">Total Contacts</p>
              <p className="text-3xl font-bold mt-1">{totalContacts}</p>
              <p className="text-primary-200 text-sm mt-1">Added to your database</p>
            </Card>
            <Card>
              <p className="text-metallic-500 text-sm">Emails Sent</p>
              <p className="text-3xl font-bold text-metallic-900 mt-1">{totalSent.toLocaleString()}</p>
              <p className="text-success-500 text-sm mt-1">{totalSent > 0 ? `+${Math.round((totalOpened / totalSent) * 100)}% open rate` : 'No sends yet'}</p>
            </Card>
            <Card>
              <p className="text-metallic-500 text-sm">WhatsApp Contacts</p>
              <p className="text-3xl font-bold text-metallic-900 mt-1">{whatsappContacts.length}</p>
              <p className="text-success-500 text-sm mt-1">With phone numbers</p>
            </Card>
            <Card>
              <p className="text-metallic-500 text-sm">Active Campaigns</p>
              <p className="text-3xl font-bold text-metallic-900 mt-1">{campaignList.filter((c: any) => c.status === 'active').length}</p>
              <p className="text-success-500 text-sm mt-1">Of {campaignList.length} total</p>
            </Card>
          </motion.div>

          {/* Channel Tabs */}
          <motion.div variants={item}>
            <div className="flex gap-2 border-b border-metallic-200">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    'flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors',
                    activeTab === tab.id ? 'border-primary-500 text-primary-600' : 'border-transparent text-metallic-500 hover:text-metallic-700',
                  )}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} variants={item} initial="hidden" animate="show" exit={{ opacity: 0 }}>
              {activeTab === 'email' && (
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-metallic-900">Email Campaigns</h3>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Search campaigns..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        leftIcon={<MagnifyingGlassIcon className="w-5 h-5" />}
                        className="w-64"
                      />
                      <Button variant="secondary" size="sm">
                        <FunnelIcon className="w-4 h-4 mr-2" />
                        Filter
                      </Button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-sm text-metallic-500 border-b border-metallic-100">
                          <th className="pb-3 font-medium">Campaign</th>
                          <th className="pb-3 font-medium">Status</th>
                          <th className="pb-3 font-medium">Sent</th>
                          <th className="pb-3 font-medium">Opened</th>
                          <th className="pb-3 font-medium">Open Rate</th>
                          <th className="pb-3 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-metallic-100">
                        {emailTemplates
                          .filter((t: any) => t.name.toLowerCase().includes(searchQuery.toLowerCase()))
                          .map((template) => {
                            const sent = Number(template.metrics?.sent || 0)
                            const opened = Number(template.metrics?.opened || 0)
                            return (
                              <tr key={template.id} className="hover:bg-metallic-50">
                                <td className="py-4 font-medium text-metallic-900">{template.name}</td>
                                <td className="py-4">
                                  <Badge variant={template.status === 'active' ? 'success' : 'warning'} dot>
                                    {template.status}
                                  </Badge>
                                </td>
                                <td className="py-4 text-metallic-600">{sent.toLocaleString()}</td>
                                <td className="py-4 text-metallic-600">{opened.toLocaleString()}</td>
                                <td className="py-4 text-metallic-600">
                                  {sent > 0 ? `${((opened / sent) * 100).toFixed(1)}%` : '-'}
                                </td>
                                <td className="py-4">
                                  <Button variant="ghost" size="sm">Edit</Button>
                                </td>
                              </tr>
                            )
                          })}
                        {emailTemplates.length === 0 && (
                          <tr>
                            <td colSpan={6} className="py-8 text-center text-metallic-500">No email campaigns yet.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </Card>
              )}

              {activeTab === 'whatsapp' && (
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-metallic-900">WhatsApp Contacts</h3>
                    <Button leftIcon={<PlusIcon className="w-4 h-4" />} size="sm">
                      Add Contact
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {whatsappContacts.map((contact) => (
                      <div key={contact.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-metallic-50 transition-colors">
                        <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center">
                          <ChatBubbleLeftIcon className="w-6 h-6 text-success-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-metallic-900">{contact.name || 'Unknown'}</p>
                          <p className="text-sm text-metallic-500">{contact.phone}</p>
                          <p className="text-sm text-metallic-400 mt-1">{contact.campaign_id ? 'Added via campaign' : 'Manual entry'}</p>
                        </div>
                        <Badge variant="success" dot>Active</Badge>
                      </div>
                    ))}
                    {whatsappContacts.length === 0 && (
                      <div className="text-center py-8 text-metallic-500">
                        <p>No WhatsApp contacts yet.</p>
                      </div>
                    )}
                  </div>
                </Card>
              )}

              {activeTab === 'telegram' && (
                <Card>
                  <div className="text-center py-12">
                    <PaperAirplaneIcon className="w-16 h-16 text-metallic-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-metallic-900 mb-2">Telegram Integration</h3>
                    <p className="text-metallic-500 mb-6 max-w-md mx-auto">
                      Connect your Telegram bot to send broadcasts and manage conversations.
                    </p>
                    <Button>Connect Telegram Bot</Button>
                  </div>
                </Card>
              )}

              {activeTab === 'social' && (
                <Card>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-metallic-900">Social Media Accounts</h3>
                    <Button leftIcon={<PlusIcon className="w-4 h-4" />} size="sm">
                      Connect Account
                    </Button>
                  </div>
                  <div className="text-center py-8 text-metallic-500">
                    <p>Connect your social accounts to begin publishing and tracking engagement.</p>
                  </div>
                </Card>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Create Campaign Modal */}
          <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create Marketing Campaign" size="lg">
            <div className="space-y-4">
              <Input label="Campaign Name" placeholder="e.g., Summer Sale 2024" value={campaignName} onChange={(e) => setCampaignName(e.target.value)} />
              <div>
                <label className="block text-sm font-medium text-metallic-700 mb-2">Campaign Type</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setCampaignType(tab.id)}
                      className={clsx(
                        'flex flex-col items-center gap-2 p-4 border-2 rounded-xl transition-all',
                        campaignType === tab.id ? 'border-primary-500 bg-primary-50 text-primary-600' : 'border-metallic-200 hover:border-primary-400 hover:bg-primary-50',
                      )}
                    >
                      <tab.icon className="w-6 h-6" />
                      <span className="text-sm font-medium capitalize">{tab.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="ghost" onClick={() => setIsCreateModalOpen(false)}>Cancel</Button>
                <Button onClick={handleAddCampaign} disabled={loading || !campaignName || !campaignType}>Create Campaign</Button>
              </div>
            </div>
          </Modal>

          {/* AI Content Generator Modal */}
          <Modal isOpen={isAIModalOpen} onClose={() => setIsAIModalOpen(false)} title="AI Content Generator" size="lg">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-metallic-700 mb-2">Generation Type</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'subjects' as const, label: 'Subject Lines', desc: '5 email subject lines' },
                    { id: 'content' as const, label: 'Content', desc: 'Marketing message' },
                    { id: 'analysis' as const, label: 'Analysis', desc: 'Campaign insights' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setAiAction(opt.id)}
                      className={clsx(
                        'p-3 border-2 rounded-xl text-left transition-all',
                        aiAction === opt.id ? 'border-primary-500 bg-primary-50' : 'border-metallic-200 hover:border-metallic-300',
                      )}
                    >
                      <p className="font-medium text-metallic-900 text-sm">{opt.label}</p>
                      <p className="text-xs text-metallic-500 mt-1">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-metallic-700 mb-2">Context (optional)</label>
                <textarea
                  value={aiContext}
                  onChange={(e) => setAiContext(e.target.value)}
                  placeholder="Describe your campaign, target audience, or paste campaign data..."
                  className="w-full h-24 px-3 py-2 border border-metallic-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setIsAIModalOpen(false)}>Cancel</Button>
                <Button leftIcon={aiLoading ? <ArrowPathIcon className="w-4 h-4 animate-spin" /> : <SparklesIcon className="w-4 h-4" />} onClick={handleAIGenerate} disabled={aiLoading}>
                  {aiLoading ? 'Generating...' : 'Generate'}
                </Button>
              </div>

              {/* AI Result */}
              {aiResult && (
                <div className="mt-4 p-4 bg-metallic-50 rounded-xl border border-metallic-200">
                  <h4 className="font-medium text-metallic-900 mb-3 flex items-center gap-2">
                    <SparklesIcon className="w-4 h-4 text-primary-500" />
                    Generated Result
                  </h4>
                  {aiResult.subjectLines && (
                    <div className="space-y-2">
                      {aiResult.subjectLines.map((line, i) => (
                        <div key={i} className="flex items-center gap-2 p-2 bg-white rounded-lg">
                          <span className="text-xs text-metallic-400 w-5">{i + 1}.</span>
                          <span className="text-sm text-metallic-700">{line}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {aiResult.content && <p className="text-sm text-metallic-700 whitespace-pre-wrap">{aiResult.content}</p>}
                  {aiResult.analysis && <p className="text-sm text-metallic-700 whitespace-pre-wrap">{aiResult.analysis}</p>}
                </div>
              )}
            </div>
          </Modal>
        </>
      )}
    </motion.div>
  )
}
