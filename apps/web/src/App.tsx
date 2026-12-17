import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAppStore } from './store/useAppStore'
import { AuthForm } from './components/auth/AuthForm'
import { Sidebar } from './components/layout/Sidebar'
import { Dashboard } from './pages/Dashboard'
import { Services } from './pages/Services'
import { Marketing } from './pages/Marketing'
import { AIAssistant } from './pages/AIAssistant'
import { CRM } from './pages/CRM'
import { VulnerabilityAssessment } from './pages/VulnerabilityAssessment'
import { GoogleMaps } from './pages/GoogleMaps'
import { LandingPage } from './pages/LandingPage'
import { EmployeePerformance } from './pages/EmployeePerformance'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { TermsConditions } from './pages/TermsConditions'
import { AboutIntelCore } from './pages/AboutIntelCore'
import { Contact } from './pages/Contact'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'
import { Careers } from './pages/Careers'
import { Press } from './pages/Press'
import { Integrations } from './pages/Integrations'
import { APIDocs } from './pages/APIDocs'
import { CookiePolicy } from './pages/CookiePolicy'
import { Security } from './pages/Security'
import { supabase } from './lib/supabase'
import { ChatWidgets } from './components/ChatWidgets'
import { Checkout } from './pages/Checkout'

// Admin emails that bypass subscription gate
const ADMIN_EMAILS = [
  'ibe@coachandheal.store',
  // Add other admin emails here
]

function isAdminUser(email: string): boolean {
  return ADMIN_EMAILS.includes(email.toLowerCase())
}

function ProtectedApp() {
  const {
    isAuthenticated,
    isLoading,
    hasActiveSubscription,
    user,
    setUser,
    setLoading,
    setSubscription,
    activeView,
    activeServiceType,
  } = useAppStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const checkSessionAndSubscription = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email || '',
            full_name: session.user.user_metadata?.full_name || null,
            avatar_url: session.user.user_metadata?.avatar_url || null,
            company_name: session.user.user_metadata?.company_name || null,
            role: 'admin',
            plan: 'starter',
            created_at: session.user.created_at,
            updated_at: new Date().toISOString(),
          })

          const isAdmin = isAdminUser(session.user.email || '')
          if (isAdmin) {
            setSubscription(true, 'pro', 'active')
          } else {
            const { data: sub } = await supabase
              .from('subscriptions')
              .select('plan, status')
              .eq('user_id', session.user.id)
              .eq('status', 'active')
              .order('created_at', { ascending: false })
              .limit(1)
              .maybeSingle() as { data: { plan: string; status: string } | null }

            if (sub) {
              setSubscription(true, sub.plan as 'starter' | 'pro' | 'enterprise', sub.status as 'active')
            } else {
              setSubscription(false, 'starter', 'trialing')
            }
          }
        }
      } catch (error) {
        console.error('Session check error:', error)
      } finally {
        setLoading(false)
      }
    }

    checkSessionAndSubscription()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email || '',
            full_name: session.user.user_metadata?.full_name || null,
            avatar_url: session.user.user_metadata?.avatar_url || null,
            company_name: session.user.user_metadata?.company_name || null,
            role: 'admin',
            plan: 'starter',
            created_at: session.user.created_at,
            updated_at: new Date().toISOString(),
          })

          const isAdmin = isAdminUser(session.user.email || '')
          if (isAdmin) {
            setSubscription(true, 'pro', 'active')
          } else {
            const { data: sub } = await supabase
              .from('subscriptions')
              .select('plan, status')
              .eq('user_id', session.user.id)
              .eq('status', 'active')
              .order('created_at', { ascending: false })
              .limit(1)
              .maybeSingle() as { data: { plan: string; status: string } | null }

            if (sub) {
              setSubscription(true, sub.plan as 'starter' | 'pro' | 'enterprise', sub.status as 'active')
            } else {
              setSubscription(false, 'starter', 'trialing')
            }
          }
        } else {
          setUser(null)
          setSubscription(false, null, null)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [setUser, setLoading, setSubscription])

  if (!mounted) return null

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-mesh">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <img src="/intelcore-logo.svg" alt="IntelCore" className="w-16 h-16 mx-auto mb-4 shadow-glow" />
          <div className="flex items-center gap-2 text-metallic-600">
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Loading IntelCore...
          </div>
        </motion.div>
      </div>
    )
  }

  // Not authenticated → show landing page
  if (!isAuthenticated) {
    return <PublicRoutes />
  }

  // Authenticated but no subscription → force to checkout (paywall)
  const isAdmin = user && isAdminUser(user.email)
  if (!hasActiveSubscription && !isAdmin) {
    return <Checkout />
  }

  // Authenticated with subscription OR admin → show dashboard

  const renderActiveView = () => {
    if (activeServiceType) {
      switch (activeServiceType) {
        case 'marketing':
          return <Marketing />
        case 'ai_assistant':
          return <AIAssistant />
        case 'crm':
          return <CRM />
        case 'vulnerability_assessment':
          return <VulnerabilityAssessment />
        case 'google_maps':
          return <GoogleMaps />
        case 'employee_performance':
          return <EmployeePerformance />
        case 'web_design':
        case 'branding':
        case 'mobile_app':
        case 'enterprise_intelligence':
          return <Services />
        default:
          return <Services />
      }
    }

    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'services':
        return <Services />
      case 'analytics':
        return <Dashboard />
      case 'settings':
        return <Dashboard />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-metallic-50">
      <Sidebar />
      <main className="lg:ml-[280px] p-6 transition-all duration-300">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeServiceType || activeView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

function PublicRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-conditions" element={<TermsConditions />} />
      <Route path="/about" element={<AboutIntelCore />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/press" element={<Press />} />
      <Route path="/integrations" element={<Integrations />} />
      <Route path="/api-docs" element={<APIDocs />} />
      <Route path="/cookie-policy" element={<CookiePolicy />} />
      <Route path="/security" element={<Security />} />
      <Route path="/auth" element={<AuthForm />} />
      <Route path="/login" element={<AuthForm />} />
      <Route path="/signup" element={<AuthForm />} />
      <Route path="/auth/callback" element={<AuthForm />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/chat-widgets" element={<ChatWidgets />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <BrowserRouter>
      <ChatWidgets />
      <ProtectedApp />
    </BrowserRouter>
  )
}

export default App