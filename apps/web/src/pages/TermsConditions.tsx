import { motion } from 'framer-motion'
import { ArrowLeftIcon, ShieldCheckIcon, DocumentTextIcon, ScaleIcon, LockClosedIcon, UserGroupIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export const TermsConditions = () => {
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
              <ScaleIcon className="w-7 h-7 text-primary-600" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-metallic-900">Terms & Conditions</h1>
              <p className="text-metallic-600 mt-2">Last updated: January 2024</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={item} className="prose prose-metallic max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <ShieldCheckIcon className="w-6 h-6 text-primary-600" />
              1. Acceptance of Terms
            </h2>
            <p className="text-metallic-600 leading-relaxed">
              By accessing and using IntelCore Enterprise Intelligence SaaS ("the Hub"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <DocumentTextIcon className="w-6 h-6 text-primary-600" />
              2. Description of Service
            </h2>
            <p className="text-metallic-600 leading-relaxed mb-4">
              IntelCore provides an AI Assistance Engine Driven Enterprise Intelligence Hub that includes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>Enterprise Intelligence & KPI Dashboards</li>
              <li>Web Design & Development Services</li>
              <li>Marketing Automation (Email, WhatsApp, Telegram, Social)</li>
              <li>AI Chat & Voice Agents powered by Cloudflare Workers AI</li>
              <li>CRM System</li>
              <li>Branding Services</li>
              <li>Vulnerability Assessment & Remediation</li>
              <li>Mobile App Development (iOS, Android, Cross-platform)</li>
              <li>Google Maps Business Visibility Optimization</li>
              <li>Employee Performance & Productivity Analytics</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <LockClosedIcon className="w-6 h-6 text-primary-600" />
              3. Subscription & Billing
            </h2>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>Subscription plans: Starter (₦300,000 / $218 per month), Pro (₦500,000 / $363 per month), Enterprise (₦1,000,000 / $726 per month)</li>
              <li>Prices can be viewed and paid in either Naira (NGN) or US Dollars (USD) — your choice at checkout</li>
              <li>Access requires payment via Paystack before using the dashboard or services</li>
              <li>Billing occurs monthly based on selected plan</li>
              <li>Subscriptions auto-renew unless cancelled 24 hours before period ends</li>
              <li>No refunds for partial months, except as required by law</li>
              <li>Price changes require 30 days notice</li>
              <li>Payment processed securely via Paystack</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <ScaleIcon className="w-6 h-6 text-primary-600" />
              4. User Responsibilities
            </h2>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>Maintain confidentiality of account credentials</li>
              <li>Use the Hub for lawful purposes only</li>
              <li>Do not attempt to reverse engineer or extract source code</li>
              <li>Respect intellectual property rights</li>
              <li>Do not use the Hub to transmit harmful code</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Do not scrape, crawl, or index the Hub without permission</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <UserGroupIcon className="w-6 h-6 text-primary-600" />
              5. Intellectual Property
            </h2>
            <p className="text-metallic-600 leading-relaxed mb-4">
              All content, features, and functionality of the Hub (excluding User Content) are owned by IntelCore and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
            </p>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>You retain ownership of your data and content uploaded to the Hub</li>
              <li>You grant IntelCore a license to use your content solely to provide the Service</li>
              <li>You may not reproduce, distribute, or create derivative works of the Hub</li>
              <li>All trademarks, logos, and brand names are property of IntelCore</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <ShieldCheckIcon className="w-6 h-6 text-primary-600" />
              6. Data Privacy & Security
            </h2>
            <p className="text-metallic-600 leading-relaxed mb-4">
              We take data protection seriously. Please review our <Link to="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link> for details on how we collect, use, and protect your information.
            </p>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>SOC 2 Type II certified</li>
              <li>ISO 27001 certified</li>
              <li>GDPR, CCPA compliant</li>
              <li>Data encrypted at rest (AES-256) and in transit (TLS 1.3)</li>
              <li>Regular penetration testing and vulnerability assessments</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <ScaleIcon className="w-6 h-6 text-primary-600" />
              7. Limitation of Liability
            </h2>
            <p className="text-metallic-600 leading-relaxed mb-4">
              To the maximum extent permitted by law, IntelCore shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities.
            </p>
            <p className="text-metallic-600 leading-relaxed">
              Our total liability shall not exceed the amount paid by you in the 12 months preceding the claim.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <DocumentTextIcon className="w-6 h-6 text-primary-600" />
              8. Termination
            </h2>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>Either party may terminate this agreement with 30 days written notice</li>
              <li>We may suspend or terminate access immediately for material breach</li>
              <li>Upon termination, you must cease all use of the Hub</li>
              <li>Data export available for 30 days post-termination</li>
              <li>Sections 5, 6, 7, and 9 survive termination</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <ScaleIcon className="w-6 h-6 text-primary-600" />
              9. Governing Law & Dispute Resolution
            </h2>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>Governing law: State of Delaware, United States</li>
              <li>Exclusive jurisdiction: Courts of Delaware</li>
              <li>Disputes resolved through binding arbitration (AAA rules)</li>
              <li>Each party bears its own attorney fees</li>
              <li>Class action waiver applies</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <ScaleIcon className="w-6 h-6 text-primary-600" />
              10. Changes to Terms
            </h2>
            <p className="text-metallic-600 leading-relaxed">
              We may modify these terms at any time. Material changes will be communicated via email or in-app notification at least 30 days before taking effect. Continued use constitutes acceptance.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-metallic-900 mb-4 flex items-center gap-2">
              <DocumentTextIcon className="w-6 h-6 text-primary-600" />
              11. Contact Us
            </h2>
            <p className="text-metallic-600 leading-relaxed mb-4">
              For questions about these Terms:
            </p>
            <ul className="list-disc list-inside space-y-2 text-metallic-600">
              <li>Email: legal@intelcorehub.sbs</li>
              <li>Address: 123 Business Ave, Tech City, TC 12345</li>
              <li>Phone: +1 (555) 123-4567</li>
            </ul>
          </section>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default TermsConditions