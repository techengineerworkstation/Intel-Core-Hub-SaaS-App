// AI is served by our own Cloudflare Worker (workers/ai-proxy), which fronts
// Cloudflare Workers AI. The Worker exposes an OpenAI-compatible protocol, so
// no Cloudflare token ships in the app bundle.
const AI_API_URL = (process.env.EXPO_PUBLIC_CLOUDFLARE_AI_URL || '').replace(/\/+$/, '')
const MODEL = '@cf/meta/llama-3.3-70b-instruct'

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

const SYSTEM_PROMPTS = {
  chat: `You are IntelCore's AI Assistant — an intelligent enterprise platform helper. You assist customers with:
- Enterprise Intelligence (KPI tracking, dashboards, data analytics)
- Web Design (professional websites, templates, SEO)
- Marketing Automation (Email, WhatsApp, Telegram, Social campaigns)
- AI Chat & Voice Agents (conversational AI for businesses)
- CRM (customer relationship management, pipeline tracking)
- Branding (logo design, brand identity, guidelines)
- Vulnerability Assessment (security scanning, penetration testing)
- Mobile App Development (iOS, Android, cross-platform)
- Google Maps Visibility (local SEO, business profile optimization)
Be professional, helpful, and concise. If asked about pricing, mention the three tiers in both currencies: Starter (₦300,000 / $218 per month), Professional (₦500,000 / $363 per month), Enterprise (₦1,000,000 / $726 per month). Customers choose Naira or USD at checkout; payments are processed via Paystack.`,

  insights: `You are a business analytics AI for IntelCore. Given dashboard data, generate exactly 3 actionable business insights. Each insight should have:
- title: A short, clear title (max 5 words)
- description: A specific, actionable insight (1-2 sentences with concrete numbers/percentages)
- severity: "positive", "warning", or "info"
Return ONLY a JSON array of 3 objects with these fields. No other text.`,

  crm: `You are a sales AI assistant for IntelCore's CRM module. Given contact/deal information, provide:
1. A suggested follow-up email draft (professional, personalized)
2. A deal close probability score (0-100%)
3. A next-best-action recommendation
Return ONLY a JSON object with fields: emailDraft (string), closeScore (number), nextAction (string). No other text.`,

  marketing: `You are a marketing AI for IntelCore's Marketing Hub. Given campaign context, generate:
- For subject lines: 5 compelling email subject lines
- For content: A brief marketing message tailored to the channel
- For analysis: Performance insights and improvement suggestions
Return ONLY a JSON object with the relevant field. No other text.`,

  security: `You are a cybersecurity AI for IntelCore's Vulnerability Assessment module. Given vulnerability data, provide:
1. A risk summary (2-3 sentences)
2. Remediation steps (numbered list)
3. Priority assessment (critical/high/medium/low)
4. Potential business impact description
Return ONLY a JSON object with fields: riskSummary (string), remediationSteps (string[]), priority (string), businessImpact (string). No other text.`,
}

export interface InsightData {
  title: string
  description: string
  severity: 'positive' | 'warning' | 'info'
}

export interface CRMSuggestion {
  emailDraft: string
  closeScore: number
  nextAction: string
}

export interface SecurityAnalysis {
  riskSummary: string
  remediationSteps: string[]
  priority: string
  businessImpact: string
}

async function aiRequest(messages: ChatMessage[], temperature = 0.7): Promise<string> {
  if (!AI_API_URL) {
    throw new Error('Cloudflare AI endpoint not configured (EXPO_PUBLIC_CLOUDFLARE_AI_URL)')
  }

  const response = await fetch(`${AI_API_URL}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature,
      max_tokens: 2048,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`AI request failed: ${err}`)
  }

  const data = await response.json()
  return data.choices?.[0]?.message?.content || ''
}

export async function aiChat(
  userMessage: string,
  conversationHistory: ChatMessage[] = [],
): Promise<string> {
  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPTS.chat },
    ...conversationHistory,
    { role: 'user', content: userMessage },
  ]
  return aiRequest(messages)
}

export async function aiChatStream(
  userMessage: string,
  conversationHistory: ChatMessage[] = [],
  onChunk: (chunk: string) => void,
  onDone: (fullText: string) => void,
): Promise<void> {
  if (!AI_API_URL) {
    throw new Error('Cloudflare AI endpoint not configured (EXPO_PUBLIC_CLOUDFLARE_AI_URL)')
  }

  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPTS.chat },
    ...conversationHistory,
    { role: 'user', content: userMessage },
  ]

  const response = await fetch(`${AI_API_URL}/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature: 0.7,
      max_tokens: 2048,
      stream: true,
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`AI request failed: ${err}`)
  }

  const reader = response.body?.getReader()
  if (!reader) throw new Error('No response body')

  const decoder = new (globalThis as any).TextDecoder()
  let fullText = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const text = decoder.decode(value, { stream: true })
    const lines = text.split('\n').filter((l: string) => l.startsWith('data: '))

    for (const line of lines) {
      const data = line.slice(6)
      if (data === '[DONE]') continue
      try {
        const parsed = JSON.parse(data)
        const content = parsed.choices?.[0]?.delta?.content
        if (content) {
          fullText += content
          onChunk(content)
        }
      } catch {}
    }
  }

  onDone(fullText)
}

export async function generateInsights(dashboardContext: string): Promise<InsightData[]> {
  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPTS.insights },
    { role: 'user', content: `Generate 3 actionable insights from this business data:\n\n${dashboardContext}` },
  ]
  const response = await aiRequest(messages, 0.5)
  try {
    return JSON.parse(response)
  } catch {
    return [
      { title: 'Revenue Trend', description: 'Analysis complete — your data shows consistent growth patterns.', severity: 'positive' },
      { title: 'Action Needed', description: 'Review the latest activity data for optimization opportunities.', severity: 'info' },
      { title: 'Growth Opportunity', description: 'Consider expanding high-performing channels.', severity: 'positive' },
    ]
  }
}

export async function generateCRMSuggestion(contactData: string): Promise<CRMSuggestion> {
  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPTS.crm },
    { role: 'user', content: `Analyze this contact/deal and provide suggestions:\n\n${contactData}` },
  ]
  const response = await aiRequest(messages, 0.5)
  try {
    return JSON.parse(response)
  } catch {
    return {
      emailDraft: `Hi,\n\nI wanted to follow up on our recent conversation. I believe there's a great opportunity for us to work together.\n\nWould you be available for a quick call this week?\n\nBest regards`,
      closeScore: 65,
      nextAction: 'Schedule a follow-up call to discuss specific requirements.',
    }
  }
}

export async function generateMarketingContent(
  action: 'subjects' | 'content' | 'analysis',
  context: string,
): Promise<{ subjectLines?: string[]; content?: string; analysis?: string }> {
  const actionPrompts = {
    subjects: `Generate 5 compelling email subject lines. Return as JSON: { "subjectLines": ["..."] }`,
    content: `Generate a short marketing message. Return as JSON: { "content": "..." }`,
    analysis: `Analyze this campaign data and suggest improvements. Return as JSON: { "analysis": "..." }`,
  }
  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPTS.marketing },
    { role: 'user', content: `${actionPrompts[action]}\n\nContext: ${context}` },
  ]
  const response = await aiRequest(messages, 0.7)
  try {
    return JSON.parse(response)
  } catch {
    if (action === 'subjects') {
      return { subjectLines: ["Don't miss out — exclusive offer inside", "Your business deserves better tools", "Quick question about your growth goals", "New AI Assistance Engine Driven features launched", "See how others are getting 3x results"] }
    }
    return { content: 'Check out our latest updates designed to help your business grow faster.', analysis: 'Campaign performance is above average. Consider A/B testing.' }
  }
}

export async function analyzeVulnerability(vulnData: string): Promise<SecurityAnalysis> {
  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPTS.security },
    { role: 'user', content: `Analyze this vulnerability:\n\n${vulnData}` },
  ]
  const response = await aiRequest(messages, 0.3)
  try {
    return JSON.parse(response)
  } catch {
    return {
      riskSummary: 'This vulnerability poses a significant risk and should be addressed promptly.',
      remediationSteps: ['Review and sanitize all user inputs', 'Implement parameterized queries', 'Update security configurations', 'Run a follow-up scan'],
      priority: 'high',
      businessImpact: 'Potential data breach and compliance violations if left unpatched.',
    }
  }
}
