import { ScrollView, View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import {
  PLANS,
  CURRENCY_META,
  planPrice,
  formatMoney,
  setCurrency,
  useCurrency,
  type Currency,
} from '../lib/pricing'

const CURRENCIES: Currency[] = ['NGN', 'USD']
const CHECKOUT_URL = 'https://intelcorehub.sbs/checkout'

export const PlansScreen = () => {
  const navigation = useNavigation<any>()
  const currency = useCurrency()
  const [pendingPlan, setPendingPlan] = useState<string | null>(null)

  const startCheckout = async (planId: string) => {
    setPendingPlan(planId)
    try {
      await Linking.openURL(`${CHECKOUT_URL}?plan=${planId}&currency=${currency}`)
    } finally {
      setPendingPlan(null)
    }
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Plans & Pricing</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.subtitle}>
          Choose Naira or USD. Pay securely with Paystack for instant access.
        </Text>

        {/* Currency toggle */}
        <View style={styles.toggle}>
          {CURRENCIES.map((code) => {
            const active = code === currency
            const meta = CURRENCY_META[code]
            return (
              <TouchableOpacity
                key={code}
                onPress={() => setCurrency(code)}
                activeOpacity={0.8}
                style={[styles.toggleButton, active && styles.toggleButtonActive]}
              >
                <Text style={[styles.toggleText, active && styles.toggleTextActive]}>
                  {meta.symbol} {meta.code}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        {PLANS.map((plan) => {
          const price = planPrice(plan, currency)
          return (
            <View
              key={plan.id}
              style={[styles.card, plan.popular && styles.cardPopular]}
            >
              {plan.popular && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Most Popular</Text>
                </View>
              )}

              <Text style={styles.planName}>{plan.name}</Text>

              <View style={styles.priceRow}>
                <Text style={styles.price}>{formatMoney(price, currency)}</Text>
                <Text style={styles.period}>{plan.period}</Text>
              </View>

              <Text style={styles.description}>{plan.description}</Text>

              <View style={styles.divider} />

              <View style={styles.features}>
                {plan.features.map((feature) => (
                  <View key={feature} style={styles.featureRow}>
                    <Ionicons name="checkmark-circle" size={17} color="#10b981" />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => void startCheckout(plan.id)}
                disabled={pendingPlan === plan.id}
                style={[styles.cta, plan.popular ? styles.ctaPrimary : styles.ctaSecondary]}
              >
                <Text style={[styles.ctaText, !plan.popular && styles.ctaTextSecondary]}>
                  {pendingPlan === plan.id ? 'Opening…' : 'Start Now'}
                </Text>
              </TouchableOpacity>
            </View>
          )
        })}

        <Text style={styles.footer}>
          Prices shown in {CURRENCY_META[currency].label} ({currency}). USD equivalents are
          converted from Naira.
        </Text>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  content: { padding: 16, paddingBottom: 40 },
  subtitle: { fontSize: 14, color: '#64748b', textAlign: 'center', marginBottom: 16, lineHeight: 20 },
  toggle: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: '#e2e8f0',
    borderRadius: 999,
    padding: 4,
    marginBottom: 20,
  },
  toggleButton: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 999,
  },
  toggleButtonActive: { backgroundColor: '#ffffff' },
  toggleText: { fontSize: 14, fontWeight: '600', color: '#64748b' },
  toggleTextActive: { color: '#0c90e9' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0c90e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardPopular: { borderColor: '#0c90e9', borderWidth: 2 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#0c90e9',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 10,
  },
  badgeText: { color: '#ffffff', fontSize: 11, fontWeight: '700' },
  planName: { fontSize: 20, fontWeight: '700', color: '#0f172a' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 8 },
  price: { fontSize: 32, fontWeight: '800', color: '#0f172a' },
  period: { fontSize: 14, color: '#94a3b8', marginLeft: 4 },
  description: { fontSize: 13, color: '#64748b', marginTop: 6, lineHeight: 19 },
  divider: { height: 1, backgroundColor: '#e2e8f0', marginVertical: 14 },
  features: { gap: 9 },
  featureRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9 },
  featureText: { flex: 1, fontSize: 13, color: '#475569', lineHeight: 19 },
  cta: {
    marginTop: 18,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  ctaPrimary: { backgroundColor: '#0c90e9' },
  ctaSecondary: { backgroundColor: '#ffffff', borderWidth: 2, borderColor: '#bae6fd' },
  ctaText: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
  ctaTextSecondary: { color: '#0c90e9' },
  footer: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
  },
})

export default PlansScreen
