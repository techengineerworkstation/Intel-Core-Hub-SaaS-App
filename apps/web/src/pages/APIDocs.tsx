import { motion } from 'framer-motion'
import { ArrowLeftIcon, CodeBracketIcon, LockClosedIcon, BoltIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const endpoints = [
  {
    method: 'GET',
    path: '/api/v1/analytics/dashboard',
    description: 'Retrieve dashboard metrics including KPIs, charts, and summary data.',
    auth: 'Bearer token required',
  },
  {
    method: 'POST',
    path: '/api/v1/ai/chat',
    description: 'Send a message to the AI assistant and receive a response.',
    auth: 'Bearer token required',
  },
  {
    method: 'GET',
    path: '/api/v1/crm/contacts',
    description: 'List all CRM contacts with filtering, pagination, and sorting.',
    auth: 'Bearer token required',
  },
  {
    method: 'POST',
    path: '/api/v1/marketing/campaigns',
    description: 'Create a new marketing campaign across email, WhatsApp, or Telegram.',
    auth: 'Bearer token required',
  },
  {
    method: 'GET',
    path: '/api/v1/employees/performance',
    description: 'Retrieve employee performance metrics and productivity data.',
    auth: 'Bearer token + Admin role',
  },
  {
    method: 'GET',
    path: '/api/v1/maps/visibility',
    description: 'Get Google Maps visibility score and local SEO metrics.',
    auth: 'Bearer token required',
  },
]

const codeExample = `// Initialize the IntelCore SDK
import { IntelCore } from '@intelcore/sdk';

const client = new IntelCore({
  apiKey: process.env.INTELCORE_API_KEY,
  environment: 'production'
});

// Fetch dashboard analytics
const dashboard = await client.analytics.getDashboard();
console.log(dashboard.kpis);

// Send a message to the AI assistant
const response = await client.ai.chat({
  message: 'Show me Q4 revenue trends',
  model: '@cf/meta/llama-3.3-70b-instruct'
});
console.log(response.content);`

export const APIDocs = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={item} className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-metallic-900 mb-4">API Documentation</h1>
          <p className="text-xl text-metallic-600 max-w-2xl">
            Build on top of IntelCore with our RESTful API. Access analytics, AI, CRM, and more programmatically.
          </p>
        </motion.div>

        {/* Quick Start */}
        <motion.div variants={item} className="mb-16">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">Quick Start</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <CodeBracketIcon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-metallic-900 mb-1">1. Get Your API Key</h3>
                <p className="text-sm text-metallic-600">Generate an API key from your dashboard settings.</p>
              </div>
            </Card>
            <Card>
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <BoltIcon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-metallic-900 mb-1">2. Make a Request</h3>
                <p className="text-sm text-metallic-600">Use our SDK or make direct HTTP requests.</p>
              </div>
            </Card>
            <Card>
              <div className="p-6 text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <LockClosedIcon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-metallic-900 mb-1">3. Secure Access</h3>
                <p className="text-sm text-metallic-600">All API calls require Bearer token authentication.</p>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Endpoints */}
        <motion.div variants={item} className="mb-16">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">API Endpoints</h2>
          <div className="space-y-3">
            {endpoints.map((endpoint, index) => (
              <Card key={index}>
                <div className="p-4 flex flex-col md:flex-row md:items-center gap-3">
                  <span className={`inline-flex px-2 py-0.5 rounded text-xs font-bold ${
                    endpoint.method === 'GET' ? 'bg-success-100 text-success-700' : 'bg-primary-100 text-primary-700'
                  }`}>
                    {endpoint.method}
                  </span>
                  <code className="text-sm font-mono text-metallic-900 flex-1">{endpoint.path}</code>
                  <span className="text-sm text-metallic-500 hidden lg:inline">{endpoint.description}</span>
                  <span className="text-xs text-metallic-400 flex items-center gap-1">
                    <LockClosedIcon className="w-3 h-3" />
                    {endpoint.auth}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Code Example */}
        <motion.div variants={item} className="mb-16">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">Code Example</h2>
          <Card className="overflow-hidden">
            <div className="bg-metallic-900 p-6">
              <pre className="text-sm text-metallic-100 font-mono overflow-x-auto whitespace-pre">{codeExample}</pre>
            </div>
          </Card>
        </motion.div>

        {/* Rate Limits */}
        <motion.div variants={item}>
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-bold text-metallic-900 mb-3">Rate Limits</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-medium text-metallic-900">Free Tier</p>
                  <p className="text-metallic-600">100 requests/minute</p>
                </div>
                <div>
                  <p className="font-medium text-metallic-900">Professional</p>
                  <p className="text-metallic-600">1,000 requests/minute</p>
                </div>
                <div>
                  <p className="font-medium text-metallic-900">Enterprise</p>
                  <p className="text-metallic-600">Unlimited</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default APIDocs
