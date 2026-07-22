import { useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

const allServices = [
  {
    id: 1,
    name: 'Enterprise Intelligence',
    description: 'AI-powered business performance intelligence and analytics.',
    icon: 'bar-chart',
    color: '#0c90e9',
    features: ['KPI tracking', 'AI insights', 'Automated reporting'],
  },
  {
    id: 2,
    name: 'Web Design',
    description: 'Professional website design and development.',
    icon: 'globe',
    color: '#8b5cf6',
    features: ['Custom design', 'SEO optimization', 'CMS integration'],
  },
  {
    id: 3,
    name: 'Marketing Automation',
    description: 'Multi-channel marketing across email, WhatsApp, and social.',
    icon: 'mail',
    color: '#22c55e',
    features: ['Email outreach', 'WhatsApp', 'Social media'],
  },
  {
    id: 4,
    name: 'AI Chat & Voice Agent',
    description: 'Intelligent conversational AI for your business.',
    icon: 'chatbubbles',
    color: '#3b82f6',
    features: ['24/7 support', 'Multi-channel', 'Voice assistance'],
  },
  {
    id: 5,
    name: 'CRM System',
    description: 'Complete customer relationship management.',
    icon: 'people',
    color: '#f97316',
    features: ['Contact management', 'Deal pipeline', 'Automation'],
  },
  {
    id: 6,
    name: 'Branding Services',
    description: 'Professional brand identity and logo design.',
    icon: 'color-palette',
    color: '#ec4899',
    features: ['Logo design', 'Brand guidelines', 'Collateral'],
  },
  {
    id: 7,
    name: 'Vulnerability Assessment',
    description: 'Security scanning and remediation services.',
    icon: 'shield-checkmark',
    color: '#ef4444',
    features: ['Security scans', 'Reports', 'Remediation'],
  },
  {
    id: 8,
    name: 'Mobile App Development',
    description: 'Cross-platform mobile app development.',
    icon: 'phone-portrait',
    color: '#6366f1',
    features: ['iOS & Android', 'Cross-platform', 'App Store'],
  },
  {
    id: 9,
    name: 'Google Maps Visibility',
    description: 'Optimize your Google Business Profile.',
    icon: 'map',
    color: '#14b8a6',
    features: ['Profile optimization', 'Reviews', 'Local SEO'],
  },
]

export const ServicesScreen = ({ navigation, route }: any) => {
  const [selectedService, setSelectedService] = useState<number | null>(
    route.params?.serviceId || null
  )

  const selectedServiceData = allServices.find((s) => s.id === selectedService)

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text style={styles.title}>Services</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Services Grid */}
        <View style={styles.servicesGrid}>
          {allServices.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={[
                styles.serviceCard,
                selectedService === service.id && styles.serviceCardActive,
              ]}
              onPress={() => setSelectedService(service.id)}
            >
              <View style={[styles.serviceIcon, { backgroundColor: `${service.color}20` }]}>
                <Ionicons name={service.icon as any} size={28} color={service.color} />
              </View>
              <Text style={styles.serviceName}>{service.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Selected Service Detail */}
        {selectedServiceData && (
          <View style={styles.detailCard}>
            <View style={[styles.detailIcon, { backgroundColor: `${selectedServiceData.color}20` }]}>
              <Ionicons name={selectedServiceData.icon as any} size={32} color={selectedServiceData.color} />
            </View>
            <Text style={styles.detailTitle}>{selectedServiceData.name}</Text>
            <Text style={styles.detailDescription}>{selectedServiceData.description}</Text>
            
            <View style={styles.featuresList}>
              <Text style={styles.featuresTitle}>Features</Text>
              {selectedServiceData.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Ionicons name="checkmark-circle" size={18} color="#22c55e" />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={styles.getStartedButton}>
              <Text style={styles.getStartedText}>Get Started</Text>
              <Ionicons name="arrow-forward" size={18} color="white" />
            </TouchableOpacity>
          </View>
        )}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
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
    padding: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  serviceCardActive: {
    borderColor: '#0c90e9',
    backgroundColor: '#f0f7ff',
  },
  serviceIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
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
  detailCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#0c90e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  detailIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  detailDescription: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 20,
    marginBottom: 20,
  },
  featuresList: {
    marginBottom: 24,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#334155',
  },
  getStartedButton: {
    backgroundColor: '#0c90e9',
    borderRadius: 12,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#0c90e9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  getStartedText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
})
