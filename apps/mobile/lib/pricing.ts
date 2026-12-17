import AsyncStorage from '@react-native-async-storage/async-storage'
import { useSyncExternalStore } from 'react'

/**
 * Mobile pricing + currency configuration.
 *
 * Mirrors apps/web/src/lib/pricing.ts: Naira is the base currency and USD is
 * derived from it at NGN_PER_USD so both tiers stay equivalent.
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

/** Price of a plan in the requested currency (whole units). */
export function planPrice(plan: Plan, currency: Currency): number {
  return currency === 'NGN' ? plan.ngn : Math.round(plan.ngn / NGN_PER_USD)
}

/** e.g. "₦300,000" or "$218". */
export function formatMoney(amount: number, currency: Currency): string {
  return `${CURRENCY_META[currency].symbol}${amount.toLocaleString()}`
}

/* -------------------------------------------------------------------------- */
/* Currency state                                                             */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = 'intelcore.currency'

let current: Currency = 'NGN'
const listeners = new Set<() => void>()

/** Loads the persisted choice. Call once on app start. */
export async function loadCurrency(): Promise<void> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY)
    const next: Currency = stored === 'USD' ? 'USD' : 'NGN'
    if (next !== current) {
      current = next
      notify()
    }
  } catch {
    // Ignore storage failures and keep the default.
  }
}

export function getCurrency(): Currency {
  return current
}

export function setCurrency(currency: Currency): void {
  if (currency === current) return
  current = currency
  notify()
  AsyncStorage.setItem(STORAGE_KEY, currency).catch(() => {
    // Non-fatal: the in-memory value still applies for this session.
  })
}

function notify(): void {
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
