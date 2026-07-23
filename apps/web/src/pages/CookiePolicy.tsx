import { motion } from 'framer-motion'
import { ArrowLeftIcon, InformationCircleIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.03 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div variants={item} className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-metallic-600 hover:text-primary-600 mb-8">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-metallic-900 mb-4">Cookie Policy</h1>
          <p className="text-metallic-600">Last updated: January 2026</p>
        </motion.div>

        <motion.div variants={item} className="space-y-8">
          <Card>
            <div className="p-8 space-y-6 text-metallic-700 leading-relaxed">
              <section>
                <h2 className="text-xl font-bold text-metallic-900 mb-3">1. What Are Cookies</h2>
                <p>Cookies are small text files stored on your device when you visit our website. They help us provide a better experience by remembering your preferences and understanding how you use our platform.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-metallic-900 mb-3">2. Types of Cookies We Use</h2>
                <div className="space-y-4">
                  <div className="bg-metallic-50 rounded-xl p-4">
                    <h3 className="font-semibold text-metallic-900 mb-1">Essential Cookies</h3>
                    <p className="text-sm">Required for the website to function. These enable core features like authentication, security, and session management. You cannot opt out of these cookies.</p>
                  </div>
                  <div className="bg-metallic-50 rounded-xl p-4">
                    <h3 className="font-semibold text-metallic-900 mb-1">Analytics Cookies</h3>
                    <p className="text-sm">Help us understand how visitors interact with our website. We use Google Analytics and internal analytics to track page views, session duration, and navigation patterns.</p>
                  </div>
                  <div className="bg-metallic-50 rounded-xl p-4">
                    <h3 className="font-semibold text-metallic-900 mb-1">Functional Cookies</h3>
                    <p className="text-sm">Remember your preferences such as language, theme, and display settings to provide a personalized experience.</p>
                  </div>
                  <div className="bg-metallic-50 rounded-xl p-4">
                    <h3 className="font-semibold text-metallic-900 mb-1">Marketing Cookies</h3>
                    <p className="text-sm">Used to track visitors across websites to display relevant advertisements. These cookies may be set by third-party advertising partners.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-metallic-900 mb-3">3. Specific Cookies We Set</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border border-metallic-200 rounded-lg overflow-hidden">
                    <thead className="bg-metallic-50">
                      <tr>
                        <th className="text-left p-3 font-semibold text-metallic-900">Cookie</th>
                        <th className="text-left p-3 font-semibold text-metallic-900">Purpose</th>
                        <th className="text-left p-3 font-semibold text-metallic-900">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-metallic-100">
                      <tr><td className="p-3 font-mono text-xs">session_id</td><td className="p-3">Authentication & session management</td><td className="p-3">Session</td></tr>
                      <tr><td className="p-3 font-mono text-xs">csrf_token</td><td className="p-3">Security & CSRF protection</td><td className="p-3">Session</td></tr>
                      <tr><td className="p-3 font-mono text-xs">theme_pref</td><td className="p-3">UI theme preference</td><td className="p-3">1 year</td></tr>
                      <tr><td className="p-3 font-mono text-xs">lang_pref</td><td className="p-3">Language preference</td><td className="p-3">1 year</td></tr>
                      <tr><td className="p-3 font-mono text-xs">_ga / _gid</td><td className="p-3">Google Analytics tracking</td><td className="p-3">2 years / 24 hrs</td></tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold text-metallic-900 mb-3">4. Managing Cookies</h2>
                <p>You can control and manage cookies through your browser settings. Most browsers allow you to block or delete cookies. However, blocking essential cookies may affect website functionality.</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Chrome: Settings &gt; Privacy &gt; Cookies</li>
                  <li>Firefox: Settings &gt; Privacy &gt; Cookies</li>
                  <li>Safari: Preferences &gt; Privacy &gt; Cookies</li>
                  <li>Edge: Settings &gt; Privacy &gt; Cookies</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold text-metallic-900 mb-3">5. Third-Party Cookies</h2>
                <p>Some cookies are placed by third-party services embedded in our pages, including Google Analytics, payment processors (Stripe), and chat widgets. We do not control these third-party cookies.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-metallic-900 mb-3">6. Updates to This Policy</h2>
                <p>We may update this Cookie Policy from time to time. Changes will be posted on this page with an updated revision date.</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-metallic-900 mb-3">7. Contact Us</h2>
                <p>For questions about our cookie practices:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>Email: privacy@intelcorehub.sbs</li>
                  <li>Address: 123 Business Ave, Tech City, TC 12345</li>
                </ul>
              </section>
            </div>
          </Card>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  )
}

export default CookiePolicy
