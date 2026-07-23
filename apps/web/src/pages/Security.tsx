import { motion } from 'framer-motion'
import { ArrowLeftIcon, ShieldCheckIcon, LockClosedIcon, BugAntIcon, ServerIcon, EyeIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const measures = [
  {
    icon: LockClosedIcon,
    title: 'Encryption at Rest & in Transit',
    description: 'All data is encrypted using AES-256 at rest and TLS 1.3 in transit. Database backups are also encrypted.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'SOC 2 Type II Compliance',
    description: 'We maintain SOC 2 Type II certification with annual third-party audits covering security, availability, and confidentiality.',
  },
  {
    icon: BugAntIcon,
    title: 'Vulnerability Management',
    description: 'Automated dependency scanning, static analysis, and regular penetration testing by independent security firms.',
  },
  {
    icon: ServerIcon,
    title: 'Infrastructure Security',
    description: 'Hosted on AWS with VPC isolation, WAF protection, DDoS mitigation, and automated failover across regions.',
  },
  {
    icon: EyeIcon,
    title: 'Access Controls',
    description: 'Role-based access control (RBAC), multi-factor authentication (MFA), and least-privilege principles enforced across all systems.',
  },
]

const certifications = [
  { name: 'SOC 2 Type II', status: 'Certified' },
  { name: 'GDPR Compliant', status: 'Compliant' },
  { name: 'CCPA Compliant', status: 'Compliant' },
  { name: 'ISO 27001', status: 'In Progress' },
]

export const Security = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={item} className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-metallic-900 mb-4">Security</h1>
          <p className="text-xl text-metallic-600 max-w-2xl">
            Security is foundational to everything we build. Learn about our commitment to protecting your data.
          </p>
        </motion.div>

        {/* Security Measures */}
        <motion.div variants={item} className="mb-16">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">Security Measures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {measures.map((measure, index) => (
              <motion.div key={index} variants={item}>
                <Card className="h-full hover:shadow-metallic-lg transition-shadow">
                  <div className="p-6">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                      <measure.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <h3 className="font-bold text-metallic-900 mb-2">{measure.title}</h3>
                    <p className="text-metallic-600 text-sm">{measure.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div variants={item} className="mb-16">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">Certifications & Compliance</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <Card key={index}>
                <div className="p-5 text-center">
                  <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <ShieldCheckIcon className="w-6 h-6 text-success-600" />
                  </div>
                  <h3 className="font-semibold text-metallic-900 text-sm">{cert.name}</h3>
                  <p className="text-xs text-success-600 mt-1">{cert.status}</p>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Bug Bounty */}
        <motion.div variants={item} className="mb-16">
          <Card className="bg-metallic-900 text-white">
            <div className="p-8 md:flex items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold mb-2">Bug Bounty Program</h3>
                <p className="text-metallic-300">
                  We run an active bug bounty program. If you discover a security vulnerability, please report it responsibly.
                  Rewards range from $100 to $5,000 based on severity.
                </p>
              </div>
              <Button variant="secondary" className="flex-shrink-0" onClick={() => window.open('mailto:security@intelcorehub.sbs?subject=Bug Report', '_blank')}>
                Report Vulnerability
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Contact */}
        <motion.div variants={item}>
          <Card>
            <div className="p-8">
              <h3 className="text-xl font-bold text-metallic-900 mb-3">Security Contact</h3>
              <div className="text-metallic-600 space-y-2">
                <p>For security inquiries, vulnerability reports, or compliance questions:</p>
                <p><strong>Email:</strong> security@intelcorehub.sbs</p>
                <p><strong>PGP Key:</strong> Available upon request</p>
                <p><strong>Response Time:</strong> Within 48 hours for security reports</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default Security
