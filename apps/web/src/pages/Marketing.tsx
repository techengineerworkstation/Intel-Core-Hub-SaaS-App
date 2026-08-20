import { useState } from 'react'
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
} from '@heroicons/react/24/outline'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Badge } from '../components/ui/Badge'
import { Modal } from '../components/ui/Modal'
import { generateMarketingContent } from '../lib/groq'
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

const emailTemplates = [
  { id: 1, name: 'Welcome Series', status: 'active', sent: 1243, opened: 892 },
  { id: 2, name: 'Product Launch', status: 'draft', sent: 0, opened: 0 },
  { id: 3, name: 'Re-engagement', status: 'active', sent: 567, opened: 312 },
  { id: 4, name: 'Newsletter', status: 'active', sent: 3421, opened: 2156 },
]

const whatsappContacts = [
  { id: 1, name: 'John Smith', phone: '+1 234 567 890', status: 'active', lastMessage: 'Thanks for the update!' },
  { id: 2, name: 'Sarah Johnson', phone: '+1 234 567 891', status: 'active', lastMessage: 'When is the meeting?' },
  { id: 3, name: 'Mike Brown', phone: '+1 234 567 892', status: 'inactive', lastMessage: 'Got it, thanks!' },
]

const socialPlatforms = [
  { id: 1, name: 'Facebook', followers: 12500, engagement: 4.2, status: 'connected' },
  { id: 2, name: 'Instagram', followers: 8900, engagement: 5.8, status: 'connected' },
  { id: 3, name: 'Twitter', followers: 5600, engagement: 2.1, status: 'connected' },
  { id: 4, name: 'LinkedIn', followers: 3200, engagement: 3.4, status: 'connected' },
  { id: 5, name: 'TikTok', followers: 15000, engagement: 8.2, status: 'pending' },
]

export const Marketing = () => {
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
        setAiResult({ analysis: 'Your email campaigns are performing above industry average with a 71.7% open rate. Consider A/B testing subject lines and send times for further optimization. WhatsApp engagement is strong — consider expanding broadcast lists.' })
      }
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-metallic-900">Marketing Hub</h1>
          <p className="text-metallic-500 mt-1">Manage your multi-channel marketing campaigns.</p>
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

      {/* Quick Stats */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
          <p className="text-primary-100 text-sm">Total Contacts</p>
          <p className="text-3xl font-bold mt-1">12,847</p>
          <p className="text-primary-200 text-sm mt-1">+234 this week</p>
        </Card>
        <Card>
          <p className="text-metallic-500 text-sm">Emails Sent</p>
          <p className="text-3xl font-bold text-metallic-900 mt-1">5,231</p>
          <p className="text-success-500 text-sm mt-1">+12% open rate</p>
        </Card>
        <Card>
          <p className="text-metallic-500 text-sm">WhatsApp Messages</p>
          <p className="text-3xl font-bold text-metallic-900 mt-1">2,156</p>
          <p className="text-success-500 text-sm mt-1">+8% response rate</p>
        </Card>
        <Card>
          <p className="text-metallic-500 text-sm">Social Engagement</p>
          <p className="text-3xl font-bold text-metallic-900 mt-1">4.8%</p>
          <p className="text-success-500 text-sm mt-1">Above average</p>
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
                    {emailTemplates.map((template) => (
                      <tr key={template.id} className="hover:bg-metallic-50">
                        <td className="py-4 font-medium text-metallic-900">{template.name}</td>
                        <td className="py-4">
                          <Badge variant={template.status === 'active' ? 'success' : 'warning'} dot>
                            {template.status}
                          </Badge>
                        </td>
                        <td className="py-4 text-metallic-600">{template.sent.toLocaleString()}</td>
                        <td className="py-4 text-metallic-600">{template.opened.toLocaleString()}</td>
                        <td className="py-4 text-metallic-600">
                          {template.sent > 0 ? `${((template.opened / template.sent) * 100).toFixed(1)}%` : '-'}
                        </td>
                        <td className="py-4">
                          <Button variant="ghost" size="sm">Edit</Button>
                        </td>
                      </tr>
                    ))}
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
                      <p className="font-medium text-metallic-900">{contact.name}</p>
                      <p className="text-sm text-metallic-500">{contact.phone}</p>
                      <p className="text-sm text-metallic-400 mt-1">{contact.lastMessage}</p>
                    </div>
                    <Badge variant={contact.status === 'active' ? 'success' : 'info'} dot>
                      {contact.status}
                    </Badge>
                  </div>
                ))}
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
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {socialPlatforms.map((platform) => (
                  <div key={platform.id} className="p-4 rounded-xl border border-metallic-200 hover:border-primary-300 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-metallic-900">{platform.name}</h4>
                      <Badge variant={platform.status === 'connected' ? 'success' : 'warning'} dot>
                        {platform.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-metallic-500">Followers</p>
                        <p className="font-semibold text-metallic-900">{platform.followers.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-metallic-500">Engagement</p>
                        <p className="font-semibold text-metallic-900">{platform.engagement}%</p>
                      </div>
                    </div>
                  </div>
                ))}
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
                  <span className="text-sm font-medium">{tab.name}</span>
                </button>
              ))}
            </div>
          </div>
          <Input label="Target Audience" placeholder="e.g., Tech companies, 50-200 employees" />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => setIsCreateModalOpen(false)}>Cancel</Button>
            <Button>Create Campaign</Button>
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
    </motion.div>
  )
}
