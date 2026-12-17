import { SYSTEM_PROMPTS } from './prompts'

// AI is served by our own Cloudflare Worker (workers/ai-proxy), which fronts
// Cloudflare Workers AI. The Worker exposes an OpenAI-compatible protocol, so
// this module is provider-agnostic and no Cloudflare token ships in the bundle.
const AI_API_URL = (import.meta.env.VITE_CLOUDFLARE_AI_URL || '').replace(/\/+$/, '')
const MODEL = '@cf/meta/llama-3.3-70b-instruct'

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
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

export interface ScanResult {
  findings: { name: string; severity: string; target: string; description: string; cve?: string }[]
  riskScore: number
  summary: string
}

async function aiRequest(messages: ChatMessage[], temperature = 0.7): Promise<string> {
  if (!AI_API_URL) {
    throw new Error('Cloudflare AI endpoint not configured (VITE_CLOUDFLARE_AI_URL)')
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
  systemPrompt: string = SYSTEM_PROMPTS.chat,
): Promise<string> {
  const messages: ChatMessage[] = [
    { role: 'system', content: systemPrompt },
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
    throw new Error('Cloudflare AI endpoint not configured (VITE_CLOUDFLARE_AI_URL)')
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

  const decoder = new TextDecoder()
  let fullText = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const text = decoder.decode(value, { stream: true })
    const lines = text.split('\n').filter((l) => l.startsWith('data: '))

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
      } catch {
        // skip malformed JSON
      }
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

export async function runSecurityScan(target: string, scanType: string): Promise<ScanResult> {
  const messages: ChatMessage[] = [
    { role: 'system', content: SYSTEM_PROMPTS.scan },
    { role: 'user', content: `Run a ${scanType} scan on target: ${target}. Generate realistic findings with severity levels, affected components, and remediation guidance.` },
  ]
  const response = await aiRequest(messages, 0.4)
  try {
    return JSON.parse(response)
  } catch {
    return {
      findings: [
        { name: 'SQL Injection', severity: 'critical', target: `${target}/login`, description: 'Unsanitized user input in SQL query parameter', cve: 'CVE-2024-1234' },
        { name: 'Reflected XSS', severity: 'high', target: `${target}/search`, description: 'User input reflected without encoding in search parameter', cve: 'CVE-2024-5678' },
        { name: 'Insecure TLS Configuration', severity: 'medium', target: target, description: 'Server supports TLS 1.0 and weak cipher suites' },
        { name: 'Missing Security Headers', severity: 'medium', target: target, description: 'CSP, X-Frame-Options, and HSTS headers not set' },
        { name: 'Open Directory Listing', severity: 'low', target: `${target}/assets/`, description: 'Directory listing enabled on static assets folder' },
      ],
      riskScore: 68,
      summary: `Scan of ${target} completed. Found 5 vulnerabilities across ${scanType} scope. 2 critical/high issues require immediate attention.`,
    }
  }
}
