import { motion } from 'framer-motion'
import { ArrowRightIcon, CheckCircleIcon, LockClosedIcon, SparklesIcon, ChartBarIcon, Cog6ToothIcon, GlobeAltIcon, ChatBubbleLeftRightIcon, UsersIcon, ShieldCheckIcon, DevicePhoneMobileIcon, MapPinIcon, PaintBrushIcon, ScaleIcon, DocumentTextIcon, InformationCircleIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { Button } from '../components/ui/Button'
import { clsx } from 'clsx'
import { Link } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { ChatWidgets } from '../components/ChatWidgets'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    description: 'Perfect for small businesses getting started',
    features: [
      'Enterprise Intelligence Dashboard',
      'KPI Tracking & AI Insights',
      'Up to 5 Data Sources',
      'Email Marketing (1,000 contacts)',
      'Basic CRM (500 contacts)',
      'Email Support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$149',
    period: '/month',
    description: 'For growing businesses that need more power',
    features: [
      'Everything in Starter',
      'Unlimited Data Sources',
      'Advanced AI Analysis',
      'Marketing Automation (WhatsApp, Telegram, Social)',
      'Advanced CRM (10,000 contacts)',
      'AI Chat & Voice Agent',
      'Vulnerability Assessment (Monthly)',
      'Google Maps Optimization',
      'Priority Support',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations with custom needs',
    features: [
      'Everything in Pro',
      'Custom Integrations',
      'Dedicated Account Manager',
      'Mobile App Development',
      'Web Design & Branding Services',
      'Custom Vulnerability Scanning',
      'SLA Guarantee',
      'On-premise Deployment Option',
      '24/7 Phone Support',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const features = [
  { icon: ChartBarIcon, title: 'Enterprise Intelligence', desc: 'Real-time KPI tracking, AI-powered insights, and automated reporting from all your data sources.' },
  { icon: GlobeAltIcon, title: 'Web Design & Development', desc: 'Custom responsive websites with SEO optimization, CMS integration, and performance tuning.' },
  { icon: Cog6ToothIcon, title: 'Marketing Automation', desc: 'Multi-channel campaigns across Email, WhatsApp, Telegram, and all social platforms.' },
  { icon: ChatBubbleLeftRightIcon, title: 'AI Chat & Voice Agent', desc: '24/7 intelligent conversational AI trained on your business capabilities and services.' },
  { icon: UsersIcon, title: 'CRM System', desc: 'Complete customer relationship management with pipeline tracking and automated follow-ups.' },
  { icon: ShieldCheckIcon, title: 'Vulnerability Assessment', desc: 'Comprehensive security scanning and remediation for web, network, API, and mobile apps.' },
  { icon: DevicePhoneMobileIcon, title: 'Mobile App Development', desc: 'Cross-platform iOS and Android apps with app store deployment and push notifications.' },
  { icon: MapPinIcon, title: 'Google Maps Visibility', desc: 'Optimize your Google Business Profile for maximum local search visibility and reviews.' },
  { icon: PaintBrushIcon, title: 'Branding Services', desc: 'Professional brand identity, logo design, style guides, and marketing collateral.' },
]

export const LandingPage = () => {
  const { hasActiveSubscription, setSubscription } = useAppStore()

  const handleSubscribe = (plan: string) => {
    if (plan === 'Enterprise') {
      window.open('mailto:sales@intelcorehub.sbs', '_blank')
    } else {
      setSubscription(true, plan.toLowerCase() as 'starter' | 'pro' | 'enterprise', 'trialing')
    }
  }

  if (hasActiveSubscription) {
    return <DashboardRedirect />
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-metallic-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">IC</span>
              </div>
              <span className="font-bold text-xl text-metallic-900">IntelCore</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link to="#features" className="text-metallic-600 hover:text-primary-600 transition-colors">Features</Link>
              <Link to="#services" className="text-metallic-600 hover:text-primary-600 transition-colors">Services</Link>
              <Link to="#pricing" className="text-metallic-600 hover:text-primary-600 transition-colors">Pricing</Link>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/auth" className="btn-ghost">Sign In</Link>
              <Button>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div variants={container} initial="hidden" animate="show" className="text-center">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-8">
              <SparklesIcon className="w-4 h-4" />
              <span>New: AI Voice Agent + Vulnerability Assessment + Mobile App Dev</span>
            </motion.div>
            
            <motion.h1 variants={item} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-metallic-900 leading-tight mb-6">
              Enterprise Intelligence
              <br />
              <span className="text-metallic-gradient">Platform</span>
            </motion.h1>
            
            <motion.p variants={item} className="text-lg sm:text-xl text-metallic-600 max-w-3xl mx-auto mb-10 leading-relaxed">
              Unify your data, automate marketing, secure your assets, and scale with AI-powered insights.
              All in one platform built for modern enterprises.
            </motion.p>
            
            <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto" onClick={() => setSubscription(true, 'pro', 'trialing')}>
                Start Free 14-Day Trial
                <ArrowRightIcon className="w-5 h-5" />
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                View Features
              </Button>
            </motion.div>
            
            <motion.p variants={item} className="mt-6 text-sm text-metallic-500">
              No credit card required · 14-day free trial · Cancel anytime
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-metallic-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">10,000+</div>
              <div className="text-sm text-metallic-500">Businesses Served</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">99.9%</div>
              <div className="text-sm text-metallic-500">Uptime Guarantee</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">50+</div>
              <div className="text-sm text-metallic-500">Integrations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">24/7</div>
              <div className="text-sm text-metallic-500">AI Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">SOC 2</div>
              <div className="text-sm text-metallic-500">Certified</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-metallic-50">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={container} initial="hidden" animate="show" className="text-center mb-16">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
              <SparklesIcon className="w-4 h-4" />
              <span>Core Features</span>
            </motion.div>
            <motion.h2 variants={item} className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-4">
              Everything you need to grow
            </motion.h2>
            <motion.p variants={item} className="text-lg text-metallic-600 max-w-2xl mx-auto">
              Nine integrated services that work together seamlessly. No more juggling multiple vendors.
            </motion.p>
          </motion.div>

          <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.article key={feature.title} variants={item} className="bg-white rounded-2xl p-8 shadow-metallic hover:shadow-metallic-lg transition-all duration-300 border border-metallic-100">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-metallic-900 mb-3">{feature.title}</h3>
                <p className="text-metallic-600 leading-relaxed">{feature.desc}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
              <Cog6ToothIcon className="w-4 h-4" />
              <span>Integrated Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-4">
              Nine services, one platform
            </h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">
              Each service is powerful alone. Together, they create an unfair advantage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ChartBarIcon, title: 'Enterprise Intelligence', desc: 'KPI dashboards, AI insights, automated reporting', services: ['KPI Tracking', 'AI Analysis', 'Auto Reports', 'Data Aggregation'] },
              { icon: GlobeAltIcon, title: 'Web Design', desc: 'Custom websites, SEO, performance optimization', services: ['Responsive Design', 'SEO Optimized', 'CMS Integration', 'Speed Optimized'] },
              { icon: Cog6ToothIcon, title: 'Marketing Automation', desc: 'Email, WhatsApp, Telegram, Social campaigns', services: ['Email Outreach', 'WhatsApp', 'Telegram', 'Social Media'] },
              { icon: ChatBubbleLeftRightIcon, title: 'AI Assistant', desc: 'Chat & voice agent trained on your business', services: ['24/7 Support', 'Multi-channel', 'Voice AI', 'Custom Training'] },
              { icon: UsersIcon, title: 'CRM', desc: 'Pipeline, contacts, automated follow-ups', services: ['Pipeline Mgmt', 'Contact DB', 'Automation', 'Analytics'] },
              { icon: ShieldCheckIcon, title: 'Vulnerability Assessment', desc: 'Security scanning & remediation', services: ['Web Scan', 'Network Scan', 'API Scan', 'Mobile Scan'] },
              { icon: DevicePhoneMobileIcon, title: 'Mobile App Dev', desc: 'iOS & Android apps with app store deployment', services: ['iOS/Android', 'Cross-platform', 'App Store', 'Push Notifs'] },
              { icon: MapPinIcon, title: 'Google Maps', desc: 'Business profile optimization & reviews', services: ['Profile Opt', 'Review Mgmt', 'Local SEO', 'Photos'] },
              { icon: PaintBrushIcon, title: 'Branding', desc: 'Identity, logos, guidelines, collateral', services: ['Logo Design', 'Brand ID', 'Style Guides', 'Collateral'] },
            ].map((service, index) => (
              <motion.article key={service.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="bg-white rounded-2xl p-6 shadow-metallic hover:shadow-metallic-lg transition-all duration-300 border border-metallic-100">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-metallic-900 mb-2">{service.title}</h3>
                <p className="text-metallic-600 text-sm mb-4">{service.desc}</p>
                <ul className="space-y-1">
                  {service.services.map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-metallic-600">
                      <CheckCircleIcon className="w-4 h-4 text-success-500 flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-metallic-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
              <LockClosedIcon className="w-4 h-4" />
              <span>Simple, Transparent Pricing</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-4">
              Choose the plan that fits
            </h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={clsx(
                  'relative bg-white rounded-2xl p-8 shadow-metallic border',
                  plan.popular
                    ? 'border-primary-300 ring-2 ring-primary-200 shadow-metallic-lg'
                    : 'border-metallic-100'
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-metallic-900">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-bold text-metallic-900">{plan.price}</span>
                    <span className="text-metallic-500">{plan.period}</span>
                  </div>
                  <p className="text-metallic-600 text-sm mt-2">{plan.description}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-metallic-600">
                      <CheckCircleIcon className="w-5 h-5 text-success-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.popular ? 'primary' : 'secondary'}
                  onClick={() => handleSubscribe(plan.name)}
                >
                  {plan.cta}
                </Button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-3xl p-12 sm:p-16 text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to transform your business?</h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Join 10,000+ companies using IntelCore to unify their data, automate marketing, and secure their future.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto bg-white text-primary-600 hover:bg-primary-50" onClick={() => setSubscription(true, 'pro', 'trialing')}>
                Start Free Trial
                <ArrowRightIcon className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white/10" onClick={() => window.open('mailto:sales@intelcorehub.sbs', '_blank')}>
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-metallic-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">IC</span>
                </div>
                <span className="font-bold text-xl">IntelCore</span>
              </div>
              <p className="text-metallic-400 text-sm">Enterprise Intelligence Platform</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-metallic-400">
                <li><Link to="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link to="#services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link to="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Integrations</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">API Docs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-metallic-400">
                <li><Link to="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Press</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-metallic-400">
                <li><Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Cookie Policy</Link></li>
                <li><Link to="#" className="hover:text-white transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-metallic-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-metallic-400 text-sm">&copy; 2024 IntelCore. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="text-metallic-400 hover:text-white transition-colors text-sm">Privacy Policy</Link>
              <Link to="/terms-conditions" className="text-metallic-400 hover:text-white transition-colors text-sm">Terms of Service</Link>
              <Link to="/about" className="text-metallic-400 hover:text-white transition-colors text-sm">About IntelCore</Link>
              <Link to="/contact" className="text-metallic-400 hover:text-white transition-colors text-sm">Contact</Link>
              <div className="flex items-center gap-6 border-l border-metallic-800 pl-6 ml-4">
                <a href="#" className="text-metallic-400 hover:text-white transition-colors">Twitter</a>
                <a href="#" className="text-metallic-400 hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="text-metallic-400 hover:text-white transition-colors">GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* Chat Widgets */}
      <ChatWidgets />
    </div>
  )
}

const DashboardRedirect = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-metallic-50">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircleIcon className="w-8 h-8 text-success-600" />
        </div>
        <h2 className="text-2xl font-bold text-metallic-900 mb-2">Welcome back!</h2>
        <p className="text-metallic-600 mb-6">Redirecting to your dashboard...</p>
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto" />
      </motion.div>
    </div>
  )
}