import { useSyncExternalStore } from 'react'

/**
 * Central pricing + currency configuration.
 *
 * Naira is the base currency; USD prices are derived from it at NGN_PER_USD so
 * the two tiers always stay equivalent. Paystack charges whichever currency the
 * visitor selects.
 */

export type Currency = 'NGN' | 'USD'

export const CURRENCY_META: Record<Currency, { code: string; symbol: string; label: string }> = {
  NGN: { code: 'NGN', symbol: '₦', label: 'Naira' },
  USD: { code: 'USD', symbol: '$', label: 'USD' },
}

/** Mid-market rate used to derive USD prices from the base Naira prices. */
export const NGN_PER_USD = 1377

export type PlanId = 'starter' | 'pro' | 'enterprise'

export interface Plan {
  id: PlanId
  name: string
  /** Base price in Naira — the single source of truth. */
  ngn: number
  period: string
  description: string
  features: string[]
  popular?: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    ngn: 300_000,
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
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    ngn: 500_000,
    period: '/month',
    description: 'For growing businesses that need more power',
    features: [
      'Everything in Starter',
      'Unlimited Data Sources',
      'Advanced AI Analysis',
      'Marketing Automation (WhatsApp, Telegram, Social)',
      'Meta Ads',
      'Advanced CRM (10,000 contacts)',
      'AI Chat & Voice Agent',
      'Vulnerability Assessment (Monthly)',
      'Google Maps Optimization',
      'Priority Support',
    ],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    ngn: 1_000_000,
    period: '/month',
    description: 'For large organizations with custom needs',
    features: [
      'Everything in Pro',
      'Meta Ads + Google Ads',
      'Custom Integrations',
      'Dedicated Account Manager',
      'Mobile App Development',
      'Web Design & Branding Services',
      'Custom Vulnerability Scanning',
      'SLA Guarantee',
      'On-premise Deployment Option',
      '24/7 Phone Support',
    ],
    popular: false,
  },
]

/** Price of a plan in the requested currency (whole units, not kobo/cents). */
export function planPrice(plan: Plan, currency: Currency): number {
  return currency === 'NGN' ? plan.ngn : Math.round(plan.ngn / NGN_PER_USD)
}

/** Price of a plan by id in the requested currency. */
export function priceFor(planId: PlanId, currency: Currency): number {
  const plan = PLANS.find((p) => p.id === planId)
  if (!plan) return 0
  return planPrice(plan, currency)
}

/** e.g. "₦300,000" or "$218". */
export function formatMoney(amount: number, currency: Currency): string {
  return `${CURRENCY_META[currency].symbol}${amount.toLocaleString()}`
}

/** Paystack takes the smallest currency unit (kobo for NGN, cents for USD). */
export function toSmallestUnit(amount: number): number {
  return Math.round(amount * 100)
}

/* -------------------------------------------------------------------------- */
/* Currency state                                                             */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = 'intelcore.currency'

let current: Currency = readStored()
const listeners = new Set<() => void>()

function readStored(): Currency {
  if (typeof window === 'undefined') return 'NGN'
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'USD' ? 'USD' : 'NGN'
  } catch {
    return 'NGN'
  }
}

export function getCurrency(): Currency {
  return current
}

export function setCurrency(currency: Currency): void {
  if (currency === current) return
  current = currency
  try {
    window.localStorage.setItem(STORAGE_KEY, currency)
  } catch {
    // Storage unavailable (private mode) — still update in-memory.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** React hook that re-renders whenever the selected currency changes. */
export function useCurrency(): Currency {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => 'NGN',
  )
}
