import { motion } from 'framer-motion'
import { ArrowLeftIcon, ShieldCheckIcon, DocumentTextIcon, LockClosedIcon, GlobeAltIcon, TruckIcon, EyeIcon, UserIcon, TrashIcon, BellIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={item} className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
              <LockClosedIcon className="w-7 h-7 text-primary-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-metallic-900">Privacy Policy</h1>
              <p className="text-metallic-600 mt-2">Last updated: January 2024</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="prose prose-metallic max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <ShieldCheckIcon className="w-6 h-6 text-primary-600" />
              1. Introduction
            </h2>
            <p className="text-metallic-600 leading-relaxed">
              IntelCore ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Enterprise Intelligence Platform ("Platform").
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <DocumentTextIcon className="w-6 h-6 text-primary-600" />
              2. Information We Collect
            </h2>
            <h3 className="text-xl font-semibold text-metallic-900 mb-3">Personal Information</h3>
            <ul className="list-disc list-inside space-y-2 text-metallic-600 mb-6">
              <li>Name, email address, phone number, company name</li>
              <li>Account credentials (encrypted)</li>
              <li>Billing and payment information</li>
              <li>Communication preferences</li>
            </ul>
            <h3 className="text-xl font-semibold text-metallic-900 mb-3">Usage Data</h3>
            <ul className="list-disc list-inside space-y-2 text-metallic-600 mb-6">
              <li>IP address, browser type, operating system</li>
              <li>Pages visited, time spent, features used</li>
              <li>API calls, data uploads, integrations</li>
              <li>Performance metrics and error logs</li>
            </ul>
            <h3 className="text-xl font-semibold text-metallic-900 mb-3">Business Data</h3>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>KPI metrics and financial data (with consent)</li>
              <li>Employee performance metrics (with consent)</li>
              <li>Marketing campaign data</li>
              <li>CRM contacts and communications</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <GlobeAltIcon className="w-6 h-6 text-primary-600" />
              3. How We Use Your Information
            </h2>
            <ul className="list-disc list-inside space-y-3 text-metallic-600">
              <li><strong>Provide Services:</strong> Deliver, maintain, and improve the Platform</li>
              <li><strong>Account Management:</strong> Create accounts, process payments, provide support</li>
              <li><strong>Personalization:</strong> Customize your experience and recommendations</li>
              <li><strong>Communication:</strong> Send updates, security alerts, marketing (with consent)</li>
              <li><strong>Analytics:</strong> Improve features, performance, and user experience</li>
              <li><strong>Security:</strong> Detect fraud, prevent abuse, ensure compliance</li>
              <li><strong>Legal Compliance:</strong> Meet legal obligations and protect rights</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <TruckIcon className="w-6 h-6 text-primary-600" />
              4. Data Sharing & Disclosure
            </h2>
            <p className="text-metallic-600 leading-relaxed mb-4">
              We do not sell your personal information. We may share data only in these circumstances:
            </p>
            <ul className="list-disc list-inside space-y-3 text-metallic-600">
              <li><strong>Service Providers:</strong> Third parties who process data on our behalf (hosting, payments, analytics)</li>
              <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
              <li><strong>Legal Requirements:</strong> When required by law, court order, or government request</li>
              <li><strong>With Consent:</strong> When you explicitly authorize sharing</li>
              <li><strong>Protection of Rights:</strong> To protect our rights, privacy, safety, or property</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <LockClosedIcon className="w-6 h-6 text-primary-600" />
              5. Data Security
            </h2>
            <ul className="list-disc list-inside space-y-3 text-metallic-600">
              <li><strong>Encryption:</strong> AES-256 at rest, TLS 1.3 in transit</li>
              <li><strong>Access Controls:</strong> Role-based access, multi-factor authentication</li>
              <li><strong>Monitoring:</strong> 24/7 security monitoring and intrusion detection</li>
              <li><strong>Audits:</strong> Annual SOC 2 Type II, penetration testing, vulnerability scans</li>
              <li><strong>Incident Response:</strong> 72-hour breach notification per GDPR</li>
              <li><strong>Data Residency:</strong> Choose US, EU, or APAC data centers</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <EyeIcon className="w-6 h-6 text-primary-600" />
              6. Your Rights
            </h2>
            <p className="text-metallic-600 leading-relaxed mb-4">Depending on your jurisdiction, you have the right to:</p>
            <ul className="list-disc list-inside space-y-3 text-metallic-600">
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Rectification:</strong> Correct inaccurate or incomplete data</li>
              <li><strong>Erasure:</strong> Request deletion of your data ("Right to be Forgotten")</li>
              <li><strong>Restriction:</strong> Limit processing of your data</li>
              <li><strong>Portability:</strong> Receive your data in a structured, commonly used format</li>
              <li><strong>Objection:</strong> Object to processing for direct marketing or legitimate interests</li>
              <li><strong>Automated Decisions:</strong> Not be subject to solely automated decisions with legal effects</li>
              <li><strong>Withdraw Consent:</strong> Withdraw consent at any time where processing is based on consent</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <TrashIcon className="w-6 h-6 text-primary-600" />
              7. Data Retention
            </h2>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>Account data: Retained while account is active + 2 years after closure</li>
              <li>Transaction records: 7 years (legal/tax requirements)</li>
              <li>Usage logs: 12 months (aggregated/anonymized after 30 days)</li>
              <li>Marketing data: Until you unsubscribe or request deletion</li>
              <li>Security logs: 24 months for incident investigation</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <BellIcon className="w-6 h-6 text-primary-600" />
              8. Cookies & Tracking
            </h2>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li><strong>Essential:</strong> Required for Platform functionality (always active)</li>
              <li><strong>Analytics:</strong> Usage patterns and performance (optional, opt-in)</li>
              <li><strong>Marketing:</strong> Personalized ads and communications (optional, opt-in)</li>
              <li><strong>Preferences:</strong> Remember settings and customization</li>
            </ul>
            <p className="text-metallic-600 mt-4">
              Manage cookie preferences in your account settings or browser settings.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <GlobeAltIcon className="w-6 h-6 text-primary-600" />
              9. International Transfers
            </h2>
            <p className="text-metallic-600 leading-relaxed">
              We may transfer data to countries with different data protection laws. We ensure adequate protection through:
            </p>
            <ul className="list-disc list-inside space-y-2 text-metallic-600 mt-4">
              <li>Standard Contractual Clauses (SCCs) approved by EU Commission</li>
              <li>UK International Data Transfer Agreement</li>
              <li>Binding Corporate Rules for intra-group transfers</li>
              <li>Adequacy decisions where applicable</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <UserIcon className="w-6 h-6 text-primary-600" />
              10. Children's Privacy
            </h2>
            <p className="text-metallic-600 leading-relaxed">
              The Platform is not intended for individuals under 16. We do not knowingly collect personal information from children. If you believe we have collected data from a child, contact us immediately for deletion.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <BellIcon className="w-6 h-6 text-primary-600" />
              11. Changes to This Policy
            </h2>
            <p className="text-metallic-600 leading-relaxed">
              We may update this Privacy Policy periodically. We will notify you of material changes via email or in-app notification at least 30 days before they take effect.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <DocumentTextIcon className="w-6 h-6 text-primary-600" />
              12. Contact Us
            </h2>
            <p className="text-metallic-600 leading-relaxed mb-4">
              For privacy inquiries, data requests, or complaints:
            </p>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>Email: privacy@intelcorehub.sbs</li>
              <li>Data Protection Officer: dpo@intelcorehub.sbs</li>
              <li>Address: 123 Business Ave, Tech City, TC 12345</li>
              <li>Phone: +1 (555) 123-4567</li>
            </ul>
            <p className="text-metallic-600 mt-4">
              You also have the right to lodge a complaint with your local data protection authority.
            </p>
          </section>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default PrivacyPolicy