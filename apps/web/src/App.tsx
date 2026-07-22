import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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
import { supabase } from './lib/supabase'

function App() {
  const { isAuthenticated, isLoading, setUser, setLoading, activeView, activeServiceType } = useAppStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Check for existing session
    const checkSession = async () => {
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
        }
      } catch (error) {
        console.error('Session check error:', error)
      } finally {
        setLoading(false)
      }
    }

    checkSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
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
        } else {
          setUser(null)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [setUser, setLoading])

  if (!mounted) return null

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-mesh">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
            <span className="text-white font-bold text-2xl">IC</span>
          </div>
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

  if (!isAuthenticated) {
    return <AuthForm />
  }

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

export default App
