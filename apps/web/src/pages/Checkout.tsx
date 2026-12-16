import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircleIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import { Button } from '../components/ui/Button'
import { useAppStore } from '../store/useAppStore'
import { supabase } from '../lib/supabase'

const PAYSTACK_PUBLIC_KEY = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || ''

const plans = [
  {
    name: 'starter',
    label: 'Starter',
    price: 300000, // Naira
    period: '/month',
    currency: 'NGN',
    features: [
      'Enterprise Intelligence Dashboard',
      'KPI Tracking & AI Insights',
      'Up to 5 Data Sources',
      'Email Marketing (1,000 contacts)',
      'Basic CRM (500 contacts)',
      'Email Support',
    ],
  },
  {
    name: 'pro',
    label: 'Pro',
    price: 500000, // Naira
    period: '/month',
    currency: 'NGN',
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
  },
  {
    name: 'enterprise',
    label: 'Enterprise',
    price: 1000000, // Naira
    period: '/month',
    currency: 'NGN',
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
  },
]

export const Checkout = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user, setSubscription } = useAppStore()

  const initialPlan = (searchParams.get('plan') || 'pro') as 'starter' | 'pro' | 'enterprise'
  const [selectedPlan, setSelectedPlan] = useState<'starter' | 'pro' | 'enterprise'>(initialPlan)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const plan = plans.find((p) => p.name === selectedPlan) || plans[1]

  useEffect(() => {
    if (!user) {
      navigate('/auth')
    }
  }, [user, navigate])

  // Initialize Paystack payment
  const handlePayWithPaystack = async () => {
    if (!user) return
    if (!PAYSTACK_PUBLIC_KEY) {
      setError('Paystack is not configured. Please set VITE_PAYSTACK_PUBLIC_KEY.')
      return
    }

    setLoading(true)
    setError('')

    // Amount in kobo (Naira * 100)
    const amountInKobo = plan.price * 100

    const handler = (window as any).PaystackPop?.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: user.email || '',
      amount: amountInKobo,
      currency: 'NGN',
      plan: selectedPlan,
      metadata: {
        user_id: user.id,
        plan: selectedPlan,
        amount: plan.price,
        currency: 'NGN',
      },
      callback: async (response: any) => {
        // Payment successful on Paystack side. Now record subscription in Supabase.
        try {
          const { error: insertError } = await supabase.from('subscriptions').insert({
            user_id: user.id,
            plan: selectedPlan,
            status: 'active',
            provider: 'paystack',
            subscription_id: response.reference,
            customer_id: response.customer?.code || null,
            amount: plan.price,
            currency: 'NGN',
            current_period_start: new Date().toISOString(),
            current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          } as never)

          if (insertError) throw insertError

          setSubscription(true, selectedPlan, 'active')
          setSuccess(true)
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : 'Failed to activate subscription.'
          setError(message)
          setLoading(false)
        }
      },
      onClose: () => {
        setLoading(false)
        setError('Payment was cancelled. Please try again to activate your subscription.')
      },
    })

    handler.openIframe()
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto p-8"
        >
          <div className="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon className="w-10 h-10 text-success-600" />
          </div>
          <h1 className="text-3xl font-bold text-metallic-900 mb-3">Welcome to IntelCore!</h1>
          <p className="text-metallic-600 mb-6">
            Your <strong>{plan.label}</strong> subscription (₦{plan.price.toLocaleString()}) is now active. Redirecting to your dashboard...
          </p>
          <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto" />
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-metallic-900 mb-2">Complete Your Subscription</h1>
          <p className="text-metallic-600">Pay securely with Paystack to activate your plan.</p>
          <button onClick={handleLogout} className="mt-3 text-sm text-metallic-400 hover:text-metallic-600 underline">
            Sign out and go back
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Plan Selection */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-metallic-900 mb-4">Select Plan</h2>
            {plans.map((p) => (
              <button
                key={p.name}
                onClick={() => setSelectedPlan(p.name as 'starter' | 'pro' | 'enterprise')}
                className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                  selectedPlan === p.name
                    ? 'border-primary-500 bg-primary-50 shadow-md'
                    : 'border-metallic-200 bg-white hover:border-metallic-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-metallic-900">{p.label}</span>
                  <span className="text-xl font-bold text-primary-600">
                    ₦{p.price.toLocaleString()}<span className="text-sm font-normal text-metallic-500">{p.period}</span>
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {p.features.slice(0, 4).map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-metallic-600">
                      <CheckCircleIcon className="w-4 h-4 text-success-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                  {p.features.length > 4 && (
                    <li className="text-xs text-metallic-400 pl-6">+{p.features.length - 4} more features</li>
                  )}
                </ul>
              </button>
            ))}
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-metallic-100">
            <div className="flex items-center gap-2 mb-6">
              <LockClosedIcon className="w-5 h-5 text-metallic-600" />
              <h2 className="text-lg font-semibold text-metallic-900">Pay with Paystack</h2>
            </div>

            {error && (
              <div className="bg-error-50 border border-error-200 text-error-700 px-4 py-3 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            {!PAYSTACK_PUBLIC_KEY && (
              <div className="bg-warning-50 border border-warning-200 text-warning-700 px-4 py-3 rounded-lg mb-4 text-sm">
                Paystack is not configured. Add <code>VITE_PAYSTACK_PUBLIC_KEY</code> to your <code>.env</code> to accept payments.
              </div>
            )}

            <div className="pt-2">
              <Button
                onClick={handlePayWithPaystack}
                className="w-full"
                size="lg"
                disabled={loading || !PAYSTACK_PUBLIC_KEY}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Pay ₦${plan.price.toLocaleString()}/mo with Paystack`
                )}
              </Button>
            </div>

            <div className="flex items-center gap-2 text-xs text-metallic-400 justify-center pt-1">
              <LockClosedIcon className="w-3.5 h-3.5" />
              <span>Secured with Paystack encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
