import { useState, useEffect } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { supabase } from '../lib/supabase'

const kpiData = [
  { id: 1, name: 'Revenue', value: '$284.5K', change: '+12.5%', trend: 'up' },
  { id: 2, name: 'Customers', value: '1,842', change: '+8.2%', trend: 'up' },
  { id: 3, name: 'Conversion', value: '3.8%', change: '-0.5%', trend: 'down' },
  { id: 4, name: 'Satisfaction', value: '92', change: '+4.1%', trend: 'up' },
]

const services = [
  { id: 1, name: 'Enterprise Intelligence', icon: 'bar-chart', color: '#0c90e9' },
  { id: 2, name: 'Web Design', icon: 'globe', color: '#8b5cf6' },
  { id: 3, name: 'Marketing', icon: 'mail', color: '#22c55e' },
  { id: 4, name: 'AI Assistant', icon: 'chatbubbles', color: '#3b82f6' },
  { id: 5, name: 'CRM', icon: 'people', color: '#f97316' },
  { id: 6, name: 'Security', icon: 'shield-checkmark', color: '#ef4444' },
]

export const DashboardScreen = ({ navigation }: any) => {
  const [refreshing, setRefreshing] = useState(false)
  const [userName, setUserName] = useState('there')

  useEffect(() => {
    getUser()
  }, [])

  const getUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (user?.user_metadata?.full_name) {
      setUserName(user.user_metadata.full_name.split(' ')[0])
    }
  }

  const onRefresh = async () => {
    setRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setRefreshing(false)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {userName}!</Text>
            <Text style={styles.subtitle}>Here's your business overview</Text>
          </View>
          <TouchableOpacity style={styles.avatar} onPress={() => navigation.navigate('Profile')}>
            <LinearGradient
              colors={['#0c90e9', '#015aa2']}
              style={styles.avatarGradient}
            >
              <Text style={styles.avatarText}>{userName.charAt(0).toUpperCase()}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Health Score */}
        <LinearGradient
          colors={['#0c90e9', '#015aa2', '#0b416e']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.healthCard}
        >
          <View style={styles.healthContent}>
            <Text style={styles.healthLabel}>Business Health Score</Text>
            <View style={styles.healthScoreRow}>
              <Text style={styles.healthScore}>78</Text>
              <Text style={styles.healthMax}>/ 100</Text>
            </View>
            <Text style={styles.healthStatus}>Grade A - Performing Well</Text>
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
              <Text style={styles.kpiName}>{kpi.name}</Text>
              <Text style={styles.kpiValue}>{kpi.value}</Text>
              <View style={styles.kpiChangeRow}>
                <Ionicons
                  name={kpi.trend === 'up' ? 'trending-up' : 'trending-down'}
                  size={14}
                  color={kpi.trend === 'up' ? '#22c55e' : '#ef4444'}
                />
                <Text
                  style={[
                    styles.kpiChange,
                    { color: kpi.trend === 'up' ? '#22c55e' : '#ef4444' },
                  ]}
                >
                  {kpi.change}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Services */}
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.servicesGrid}>
          {services.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={styles.serviceCard}
              onPress={() => navigation.navigate('Services', { serviceId: service.id })}
            >
              <View style={[styles.serviceIcon, { backgroundColor: `${service.color}20` }]}>
                <Ionicons name={service.icon as any} size={24} color={service.color} />
              </View>
              <Text style={styles.serviceName} numberOfLines={2}>
                {service.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Activity */}
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityList}>
          {[
            { id: 1, action: 'New lead captured', time: '2 min ago', icon: 'person-add' },
            { id: 2, action: 'Campaign completed', time: '1 hour ago', icon: 'checkmark-circle' },
            { id: 3, action: 'Security scan done', time: '3 hours ago', icon: 'shield-checkmark' },
          ].map((activity) => (
            <View key={activity.id} style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Ionicons name={activity.icon as any} size={20} color="#0c90e9" />
              </View>
              <View style={styles.activityContent}>
                <Text style={styles.activityAction}>{activity.action}</Text>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={20} color="#ef4444" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  avatarGradient: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  healthCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  healthContent: {
    flex: 1,
  },
  healthLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  healthScoreRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 8,
  },
  healthScore: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'white',
  },
  healthMax: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.6)',
    marginLeft: 4,
  },
  healthStatus: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 8,
  },
  healthCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  healthCircleInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  healthCircleText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0c90e9',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 12,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  kpiCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#0c90e9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  kpiName: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 8,
  },
  kpiValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  kpiChangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  kpiChange: {
    fontSize: 12,
    fontWeight: '500',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  serviceCard: {
    width: '30%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#0c90e9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceName: {
    fontSize: 11,
    color: '#334155',
    textAlign: 'center',
    fontWeight: '500',
  },
  activityList: {
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f7ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityAction: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0f172a',
  },
  activityTime: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 2,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    backgroundColor: '#fef2f2',
    borderRadius: 12,
    marginBottom: 24,
  },
  signOutText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ef4444',
  },
})
