import { motion, useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LockClosedIcon,
  SparklesIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  UsersIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  MapPinIcon,
  PaintBrushIcon,
} from '@heroicons/react/24/outline'
import { Button } from '../components/ui/Button'
import { clsx } from 'clsx'
import { Link, useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { supabase } from '../lib/supabase'
import { Footer } from '../components/layout/Footer'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } } }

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
    cta: 'Start Now',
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
  { icon: ChartBarIcon, title: 'Enterprise Intelligence', desc: 'Real-time KPI tracking, AI Assistance Engine Driven insights, and automated reporting from all your data sources.' },
  { icon: GlobeAltIcon, title: 'Web Design & Development', desc: 'Custom responsive websites with SEO optimization, CMS integration, and performance tuning.' },
  { icon: Cog6ToothIcon, title: 'Marketing Automation', desc: 'Multi-channel campaigns across Email, WhatsApp, Telegram, and all social platforms.' },
  { icon: ChatBubbleLeftRightIcon, title: 'AI Chat & Voice Agent', desc: '24/7 intelligent conversational AI trained on your business capabilities and services.' },
  { icon: UsersIcon, title: 'CRM System', desc: 'Complete customer relationship management with pipeline tracking and automated follow-ups.' },
  { icon: ShieldCheckIcon, title: 'Vulnerability Assessment', desc: 'Comprehensive security scanning and remediation for web, network, API, and mobile apps.' },
  { icon: DevicePhoneMobileIcon, title: 'Mobile App Development', desc: 'Cross-platform iOS and Android apps with app store deployment and push notifications.' },
  { icon: MapPinIcon, title: 'Google Maps Visibility', desc: 'Optimize your Google Business Profile for maximum local search visibility and reviews.' },
  { icon: PaintBrushIcon, title: 'Branding Services', desc: 'Professional brand identity, logo design, style guides, and marketing collateral.' },
]

const trustStats = [
  { value: '10,000+', label: 'Businesses Served' },
  { value: '99.9%', label: 'Uptime Guarantee' },
  { value: '50+', label: 'Integrations' },
  { value: '24/7', label: 'AI Support' },
  { value: 'SOC 2', label: 'Certified' },
]

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const ADMIN_EMAILS = ['ibe@coachandheal.store']
function isAdminUser(email: string): boolean {
  return ADMIN_EMAILS.includes(email.toLowerCase())
}

export const LandingPage = () => {
  const { hasActiveSubscription, isAuthenticated } = useAppStore()
  const navigate = useNavigate()

  const handleSubscribe = (plan: string) => {
    if (plan === 'Enterprise') {
      window.open('mailto:sales@intelcorehub.sbs', '_blank')
    } else if (!isAuthenticated) {
      navigate('/auth')
    } else {
      navigate(`/checkout?plan=${plan.toLowerCase()}`)
    }
  }

  const handleGetStarted = () => {
    navigate('/auth')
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
              <img src="/intelcore-logo.svg" alt="IntelCore" className="w-10 h-10" />
              <span className="font-bold text-xl text-metallic-900">IntelCore</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-metallic-600 hover:text-primary-600 transition-colors">Features</a>
              <a href="#services" className="text-sm font-medium text-metallic-600 hover:text-primary-600 transition-colors">Services</a>
              <a href="#pricing" className="text-sm font-medium text-metallic-600 hover:text-primary-600 transition-colors">Pricing</a>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/auth" className="text-sm font-medium text-metallic-600 hover:text-primary-600 transition-colors px-4 py-2">Sign In</Link>
              <Button onClick={handleGetStarted}>Start Now</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-60" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-300 rounded-full blur-3xl opacity-15" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div variants={container} initial="hidden" animate="show" className="text-center">
            <motion.div variants={item} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-8 border border-primary-100">
              <SparklesIcon className="w-4 h-4" />
              <span>New: AI Voice Agent + Vulnerability Assessment + Mobile App Dev</span>
            </motion.div>

            <motion.h1 variants={item} className="text-5xl sm:text-6xl lg:text-7xl font-bold text-metallic-900 leading-[1.1] mb-8">
              Enterprise Intelligence
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700">Platform</span>
            </motion.h1>

            <motion.p variants={item} className="text-lg sm:text-xl text-metallic-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Unify your data, automate marketing, secure your assets, and scale with AI Assistance Engine Driven insights.
              All in one platform built for modern enterprises.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto px-8" onClick={() => handleSubscribe('Pro')}>
                Start Free 14-Day Trial
                <ArrowRightIcon className="w-5 h-5" />
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto px-8" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                View Features
              </Button>
            </motion.div>

            <motion.p variants={item} className="mt-8 text-sm text-metallic-500">
              No credit card required · 14-day free trial · Cancel anytime
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-metallic-100 bg-metallic-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
            {trustStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-primary-600">{stat.value}</div>
                <div className="text-sm text-metallic-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
              <SparklesIcon className="w-4 h-4" />
              <span>Core Features</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-metallic-900 mb-4">
              Everything you need to grow
            </h2>
            <p className="text-lg text-metallic-600 max-w-2xl mx-auto">
              Nine integrated services that work together seamlessly. No more juggling multiple vendors.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-8 shadow-metallic hover:shadow-metallic-lg transition-all duration-300 border border-metallic-100 cursor-default"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-200 transition-colors">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-metallic-900 mb-3">{feature.title}</h3>
                <p className="text-metallic-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-metallic-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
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
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: ChartBarIcon, title: 'Enterprise Intelligence', desc: 'KPI dashboards, AI insights, automated reporting', tags: ['KPI Tracking', 'AI Analysis', 'Auto Reports', 'Data Aggregation'] },
              { icon: GlobeAltIcon, title: 'Web Design', desc: 'Custom websites, SEO, performance optimization', tags: ['Responsive Design', 'SEO Optimized', 'CMS Integration', 'Speed Tuned'] },
              { icon: Cog6ToothIcon, title: 'Marketing Automation', desc: 'Email, WhatsApp, Telegram, Social campaigns', tags: ['Email Outreach', 'WhatsApp', 'Telegram', 'Social Media'] },
              { icon: ChatBubbleLeftRightIcon, title: 'AI Assistant', desc: 'Chat & voice agent trained on your business', tags: ['24/7 Support', 'Multi-channel', 'Voice AI', 'Custom Training'] },
              { icon: UsersIcon, title: 'CRM', desc: 'Pipeline, contacts, automated follow-ups', tags: ['Pipeline Mgmt', 'Contact DB', 'Automation', 'Analytics'] },
              { icon: ShieldCheckIcon, title: 'Vulnerability Assessment', desc: 'Security scanning & remediation', tags: ['Web Scan', 'Network Scan', 'API Scan', 'Mobile Scan'] },
              { icon: DevicePhoneMobileIcon, title: 'Mobile App Dev', desc: 'iOS & Android apps with app store deployment', tags: ['iOS/Android', 'Cross-platform', 'App Store', 'Push Notifs'] },
              { icon: MapPinIcon, title: 'Google Maps', desc: 'Business profile optimization & reviews', tags: ['Profile Opt', 'Review Mgmt', 'Local SEO', 'Photos'] },
              { icon: PaintBrushIcon, title: 'Branding', desc: 'Identity, logos, guidelines, collateral', tags: ['Logo Design', 'Brand ID', 'Style Guides', 'Collateral'] },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-6 shadow-metallic hover:shadow-metallic-lg transition-all duration-300 border border-metallic-100"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-metallic-900 mb-2">{service.title}</h3>
                <p className="text-metallic-600 text-sm mb-4">{service.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 bg-metallic-100 text-metallic-600 text-xs rounded-lg font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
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
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={clsx(
                  'relative bg-white rounded-2xl p-8 shadow-metallic border transition-all duration-300',
                  plan.popular ? 'border-primary-300 ring-2 ring-primary-200 shadow-metallic-lg' : 'border-metallic-100 hover:shadow-metallic-lg',
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-metallic-900">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mt-3">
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
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <div className="bg-gradient-to-r from-primary-500 to-primary-700 rounded-3xl p-12 sm:p-16 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to transform your business?</h2>
                <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
                  Join 10,000+ companies using IntelCore to unify their data, automate marketing, and secure their future.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button size="lg" className="w-full sm:w-auto bg-white text-primary-600 hover:bg-primary-50 px-8" onClick={() => handleSubscribe('Pro')}>
                    Start Free Trial
                    <ArrowRightIcon className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white/10 px-8" onClick={() => window.open('mailto:sales@intelcorehub.sbs', '_blank')}>
                    Contact Sales
                  </Button>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}

const DashboardRedirect = () => {
  const navigate = useNavigate()
  const { user } = useAppStore()

  useEffect(() => {
    const checkSessionAndRedirect = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        navigate('/auth')
        return
      }

      if (user && !isAdminUser(user.email)) {
        const { data: sub } = await supabase
          .from('subscriptions')
          .select('id')
          .eq('user_id', user.id)
          .eq('status', 'active')
          .limit(1)
          .maybeSingle()

        if (!sub) {
          navigate('/')
          return
        }
      }

      const timer = setTimeout(() => {
        navigate('/')
      }, 2000)
      return () => clearTimeout(timer)
    }
    checkSessionAndRedirect()
  }, [navigate, user])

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
