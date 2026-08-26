import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircleIcon, CreditCardIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import { Button } from '../components/ui/Button'
import { useAppStore } from '../store/useAppStore'
import { supabase } from '../lib/supabase'

const plans = [
  {
    name: 'starter',
    label: 'Starter',
    price: 49,
    period: '/month',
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
    price: 149,
    period: '/month',
    features: [
      'Everything in Starter',
      'Unlimited Data Sources',
      'Advanced AI Analysis',
      'Marketing Automation',
      'Advanced CRM (10,000 contacts)',
      'AI Chat & Voice Agent',
      'Vulnerability Assessment',
      'Google Maps Optimization',
      'Priority Support',
    ],
  },
]

export const Checkout = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user, setSubscription } = useAppStore()

  const initialPlan = searchParams.get('plan') || 'pro'
  const [selectedPlan, setSelectedPlan] = useState(initialPlan)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    cardNumber: '',
    expiry: '',
    cvc: '',
    name: '',
    email: user?.email || '',
  })

  useEffect(() => {
    if (!user) {
      navigate('/auth')
    }
  }, [user, navigate])

  const plan = plans.find((p) => p.name === selectedPlan) || plans[1]

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\D/g, '').slice(0, 16)
    return v.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\D/g, '').slice(0, 4)
    if (v.length >= 2) return v.slice(0, 2) + '/' + v.slice(2)
    return v
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setLoading(true)
    setError('')

    try {
      const cardLast4 = formData.cardNumber.replace(/\s/g, '').slice(-4)
      const cardBrand = formData.cardNumber.startsWith('4') ? 'visa' : 'mastercard'

      const { error: insertError } = await supabase.from('subscriptions').insert({
        user_id: user.id,
        plan: selectedPlan,
        status: 'active',
        card_last4: cardLast4,
        card_brand: cardBrand,
        amount: plan.price,
        currency: 'USD',
      } as never)

      if (insertError) throw insertError

      setSubscription(true, selectedPlan as 'starter' | 'pro' | 'enterprise', 'active')
      setSuccess(true)

      setTimeout(() => {
        navigate('/')
      }, 2000)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Payment failed. Please try again.'
      setError(message)
    } finally {
      setLoading(false)
    }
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
            Your <strong>{plan.label}</strong> subscription is now active. Redirecting to your dashboard...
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
          <p className="text-metallic-600">Choose your plan and enter payment details to get started</p>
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
                onClick={() => setSelectedPlan(p.name)}
                className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                  selectedPlan === p.name
                    ? 'border-primary-500 bg-primary-50 shadow-md'
                    : 'border-metallic-200 bg-white hover:border-metallic-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-metallic-900">{p.label}</span>
                  <span className="text-xl font-bold text-primary-600">
                    ${p.price}<span className="text-sm font-normal text-metallic-500">{p.period}</span>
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

          {/* Payment Form */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-metallic-100">
            <div className="flex items-center gap-2 mb-6">
              <CreditCardIcon className="w-5 h-5 text-metallic-600" />
              <h2 className="text-lg font-semibold text-metallic-900">Payment Details</h2>
            </div>

            {error && (
              <div className="bg-error-50 border border-error-200 text-error-700 px-4 py-3 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-metallic-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 border border-metallic-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-metallic-700 mb-1">Card Number</label>
                <input
                  type="text"
                  value={formData.cardNumber}
                  onChange={(e) => setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })}
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-4 py-2.5 border border-metallic-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-metallic-700 mb-1">Expiry</label>
                  <input
                    type="text"
                    value={formData.expiry}
                    onChange={(e) => setFormData({ ...formData, expiry: formatExpiry(e.target.value) })}
                    placeholder="MM/YY"
                    className="w-full px-4 py-2.5 border border-metallic-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-metallic-700 mb-1">CVC</label>
                  <input
                    type="text"
                    value={formData.cvc}
                    onChange={(e) => setFormData({ ...formData, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                    placeholder="123"
                    className="w-full px-4 py-2.5 border border-metallic-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-metallic-700 mb-1">Name on Card</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-2.5 border border-metallic-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                  required
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={loading}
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
                    `Subscribe for $${plan.price}/mo`
                  )}
                </Button>
              </div>

              <div className="flex items-center gap-2 text-xs text-metallic-400 justify-center pt-1">
                <LockClosedIcon className="w-3.5 h-3.5" />
                <span>Secured with 256-bit SSL encryption</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
