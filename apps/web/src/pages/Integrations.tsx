import { motion } from 'framer-motion'
import { ArrowLeftIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const integrations = [
  {
    name: 'Slack',
    category: 'Communication',
    description: 'Send real-time alerts, KPI updates, and team notifications directly to Slack channels.',
    status: 'available',
  },
  {
    name: 'Google Workspace',
    category: 'Productivity',
    description: 'Sync contacts, calendar events, and documents with Google Workspace for seamless collaboration.',
    status: 'available',
  },
  {
    name: 'Microsoft 365',
    category: 'Productivity',
    description: 'Integrate with Outlook, Teams, and SharePoint for enterprise-grade workflow automation.',
    status: 'available',
  },
  {
    name: 'Zapier',
    category: 'Automation',
    description: 'Connect IntelCore to 5,000+ apps with Zapier. Automate workflows without writing code.',
    status: 'available',
  },
  {
    name: 'Stripe',
    category: 'Payments',
    description: 'Process payments, manage subscriptions, and sync financial data with Stripe.',
    status: 'available',
  },
  {
    name: 'HubSpot',
    category: 'CRM',
    description: 'Bi-directional sync with HubSpot for contacts, deals, and marketing campaign data.',
    status: 'coming-soon',
  },
  {
    name: 'Salesforce',
    category: 'CRM',
    description: 'Enterprise CRM integration for lead management, pipeline tracking, and reporting.',
    status: 'coming-soon',
  },
  {
    name: 'Jira',
    category: 'Project Management',
    description: 'Track issues, manage sprints, and link project tasks to business KPIs.',
    status: 'coming-soon',
  },
]

export const Integrations = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={item} className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-metallic-900 mb-4">Integrations</h1>
          <p className="text-xl text-metallic-600 max-w-2xl">
            Connect IntelCore with the tools your team already uses. Automate workflows and sync data seamlessly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration, index) => (
            <motion.div key={index} variants={item}>
              <Card className="h-full hover:shadow-metallic-lg transition-shadow">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                      <span className="text-primary-700 font-bold text-sm">{integration.name.substring(0, 2).toUpperCase()}</span>
                    </div>
                    {integration.status === 'available' ? (
                      <span className="flex items-center gap-1 text-success-600 text-xs font-medium">
                        <CheckCircleIcon className="w-4 h-4" />
                        Available
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-metallic-100 text-metallic-500 rounded-full text-xs font-medium">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-primary-600 font-medium mb-1">{integration.category}</p>
                  <h3 className="text-lg font-bold text-metallic-900 mb-2">{integration.name}</h3>
                  <p className="text-metallic-600 text-sm">{integration.description}</p>
                  <div className="mt-4">
                    <Button variant={integration.status === 'available' ? 'secondary' : 'ghost'} size="sm" className="w-full">
                      {integration.status === 'available' ? 'Connect' : 'Join Waitlist'}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div variants={item} className="mt-16">
          <Card className="bg-metallic-50">
            <div className="p-8 text-center">
              <h3 className="text-xl font-bold text-metallic-900 mb-2">Need a Custom Integration?</h3>
              <p className="text-metallic-600 mb-4">
                Our team can build custom integrations for your specific workflow requirements.
              </p>
              <Button onClick={() => window.open('mailto:support@intelcorehub.sbs?subject=Custom Integration Request', '_blank')}>
                Contact Us
              </Button>
            </div>
          </Card>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default Integrations
