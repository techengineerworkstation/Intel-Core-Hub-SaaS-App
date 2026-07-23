import { useState, useEffect, useCallback } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { supabase } from '../lib/supabase'
import { generateInsights, type InsightData } from '../lib/groq'

const kpiData = [
  { id: 1, name: 'Revenue', value: '$42.8K', change: '+8.3%', trend: 'up' as const, color: '#0c90e9' },
  { id: 2, name: 'Customers', value: '324', change: '+5.1%', trend: 'up' as const, color: '#22c55e' },
  { id: 3, name: 'Conversion', value: '2.4%', change: '+0.3%', trend: 'up' as const, color: '#f59e0b' },
  { id: 4, name: 'Satisfaction', value: '88%', change: '+2.1%', trend: 'up' as const, color: '#ef4444' },
]

const services = [
  { id: 1, name: 'Enterprise Intelligence', icon: 'bar-chart', color: '#0c90e9', type: 'enterprise_intelligence' },
  { id: 2, name: 'Web Design', icon: 'globe', color: '#8b5cf6', type: 'web_design' },
  { id: 3, name: 'Marketing', icon: 'mail', color: '#22c55e', type: 'marketing' },
  { id: 4, name: 'AI Assistant', icon: 'chatbubbles', color: '#3b82f6', type: 'ai_assistant' },
  { id: 5, name: 'CRM', icon: 'people', color: '#f97316', type: 'crm' },
  { id: 6, name: 'Security', icon: 'shield-checkmark', color: '#ef4444', type: 'vulnerability_assessment' },
]

const fallbackInsights: InsightData[] = [
  { title: 'Revenue Trend', description: 'Revenue has grown 23% over the last quarter. Email Ops service is driving engagement with 81% utilization.', severity: 'positive' },
  { title: 'Conversion Alert', description: 'Conversion rate dipped 0.5% this week. Consider A/B testing landing page headlines.', severity: 'warning' },
  { title: 'Customer Insight', description: 'Customers using 3+ services have 4x higher retention. Cross-sell Analytics to WhatsApp users.', severity: 'info' },
]

const recentActivity = [
  { id: 1, action: 'New lead captured from Email campaign', time: '5 min ago', icon: 'person-add', color: '#0c90e9' },
  { id: 2, action: 'Deal closed with TechCorp — $12,500', time: '1 hr ago', icon: 'checkmark-circle', color: '#22c55e' },
  { id: 3, action: 'AI Writer generated 5 content pieces', time: '2 hr ago', icon: 'sparkles', color: '#8b5cf6' },
  { id: 4, action: 'Security scan completed', time: '3 hr ago', icon: 'shield-checkmark', color: '#ef4444' },
]

const SEVERITY_ICONS: Record<string, string> = { positive: 'trending-up', warning: 'warning', info: 'information-circle' }
const SEVERITY_COLORS: Record<string, string> = { positive: '#22c55e', warning: '#f59e0b', info: '#0c90e9' }

export const DashboardScreen = ({ navigation }: any) => {
  const [refreshing, setRefreshing] = useState(false)
  const [userName, setUserName] = useState('there')
  const [aiInsights, setAiInsights] = useState<InsightData[]>(fallbackInsights)
  const [insightsLoading, setInsightsLoading] = useState(false)

  useEffect(() => { getUser(); fetchInsights() }, [])

  const getUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (user?.user_metadata?.full_name) {
      setUserName(user.user_metadata.full_name.split(' ')[0])
    }
  }

  const fetchInsights = useCallback(async () => {
    setInsightsLoading(true)
    try {
      const context = 'Revenue: $42,800 (+8.3% MoM), Customers: 324 (+5.1%), Conversion: 2.4% (+0.3%), Satisfaction: 88% (+2.1%). Top services: Email Ops (81%), AI Writer (72%), Chatbot (63%), CRM (58%).'
      const result = await generateInsights(context)
      setAiInsights(result)
    } catch {
      setAiInsights(fallbackInsights)
    } finally {
      setInsightsLoading(false)
    }
  }, [])

  const onRefresh = async () => {
    setRefreshing(true)
    await fetchInsights()
    setRefreshing(false)
  }

  const handleSignOut = async () => { await supabase.auth.signOut() }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {userName}!</Text>
            <Text style={styles.subtitle}>Here's your business overview</Text>
          </View>
          <TouchableOpacity style={styles.avatar} onPress={() => navigation.navigate('Profile')}>
            <LinearGradient colors={['#0c90e9', '#015aa2']} style={styles.avatarGradient}>
              <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Health Score */}
        <LinearGradient colors={['#0c90e9', '#015aa2', '#0b416e']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.healthCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.healthLabel}>Business Health Score</Text>
            <View style={styles.healthScoreRow}>
              <Text style={styles.healthScore}>87</Text>
              <Text style={styles.healthMax}>/ 100</Text>
            </View>
            <Text style={styles.healthStatus}>Excellent Performance</Text>
          </View>
          <View style={styles.healthCircle}>
            <View style={styles.healthCircleInner}>
              <Text style={styles.healthCircleText}>A</Text>
            </View>
          </View>
        </LinearGradient>

        {/* KPI Grid */}
        <Text style={styles.sectionTitle}>Key Metrics</Text>
        <View style={styles.kpiGrid}>
          {kpiData.map((kpi) => (
            <View key={kpi.id} style={styles.kpiCard}>
              <View style={[styles.kpiAccent, { backgroundColor: kpi.color }]} />
              <Text style={styles.kpiName}>{kpi.name}</Text>
              <Text style={styles.kpiValue}>{kpi.value}</Text>
              <View style={styles.kpiChangeRow}>
                <Ionicons name={kpi.trend === 'up' ? 'trending-up' : 'trending-down'} size={14} color="#22c55e" />
                <Text style={[styles.kpiChange, { color: '#22c55e' }]}>{kpi.change}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Services */}
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.servicesGrid}>
          {services.map((service) => (
            <TouchableOpacity key={service.id} style={styles.serviceCard} onPress={() => navigation.navigate('Services')}>
              <View style={[styles.serviceIcon, { backgroundColor: `${service.color}15` }]}>
                <Ionicons name={service.icon as any} size={24} color={service.color} />
              </View>
              <Text style={styles.serviceName} numberOfLines={2}>{service.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* AI Insights */}
        <View style={styles.sectionHeader}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Ionicons name="sparkles" size={18} color="#0c90e9" />
            <Text style={styles.sectionTitle}>AI Insights</Text>
          </View>
          <TouchableOpacity onPress={fetchInsights} disabled={insightsLoading}>
            <Ionicons name={insightsLoading ? 'sync' : 'refresh'} size={18} color="#0c90e9" style={insightsLoading ? { transform: [{ rotate: '180deg' }] } : {}} />
          </TouchableOpacity>
        </View>
        <View style={styles.insightsContainer}>
          {aiInsights.map((insight, i) => (
            <View key={i} style={styles.insightCard}>
              <View style={[styles.insightIcon, { backgroundColor: `${SEVERITY_COLORS[insight.severity]}15` }]}>
                <Ionicons name={SEVERITY_ICONS[insight.severity] as any} size={18} color={SEVERITY_COLORS[insight.severity]} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightDesc}>{insight.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityList}>
          {recentActivity.map((activity) => (
            <View key={activity.id} style={styles.activityItem}>
              <View style={[styles.activityIcon, { backgroundColor: `${activity.color}15` }]}>
                <Ionicons name={activity.icon as any} size={18} color={activity.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.activityAction}>{activity.action}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={20} color="#ef4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 24 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { fontSize: 14, color: '#64748b', marginTop: 4 },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  avatarGradient: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  healthCard: { borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  healthLabel: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  healthScoreRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 8 },
  healthScore: { fontSize: 48, fontWeight: 'bold', color: 'white' },
  healthMax: { fontSize: 18, color: 'rgba(255,255,255,0.6)', marginLeft: 4 },
  healthStatus: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 8 },
  healthCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  healthCircleInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' },
  healthCircleText: { fontSize: 24, fontWeight: 'bold', color: '#0c90e9' },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a', marginBottom: 12 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  kpiCard: { width: '48%', backgroundColor: 'white', borderRadius: 16, padding: 16, overflow: 'hidden', shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  kpiAccent: { position: 'absolute', top: 0, left: 0, width: 4, height: '100%', borderTopLeftRadius: 16, borderBottomLeftRadius: 16 },
  kpiName: { fontSize: 12, color: '#64748b', marginBottom: 8, marginLeft: 4 },
  kpiValue: { fontSize: 24, fontWeight: 'bold', color: '#0f172a', marginLeft: 4 },
  kpiChangeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 4, marginLeft: 4 },
  kpiChange: { fontSize: 12, fontWeight: '500' },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  serviceCard: { width: '30%', backgroundColor: 'white', borderRadius: 16, padding: 16, alignItems: 'center', shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  serviceIcon: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  serviceName: { fontSize: 11, color: '#334155', textAlign: 'center', fontWeight: '500' },
  insightsContainer: { gap: 10, marginBottom: 24 },
  insightCard: { flexDirection: 'row', backgroundColor: 'white', borderRadius: 14, padding: 14, gap: 12, shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  insightIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  insightTitle: { fontSize: 14, fontWeight: '600', color: '#0f172a', marginBottom: 4 },
  insightDesc: { fontSize: 13, color: '#64748b', lineHeight: 18 },
  activityList: { backgroundColor: 'white', borderRadius: 16, overflow: 'hidden', marginBottom: 24, shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  activityItem: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', gap: 12 },
  activityIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  activityAction: { fontSize: 14, fontWeight: '500', color: '#0f172a' },
  activityTime: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  signOutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, backgroundColor: '#fef2f2', borderRadius: 12, marginBottom: 24 },
  signOutText: { fontSize: 16, fontWeight: '500', color: '#ef4444' },
})
