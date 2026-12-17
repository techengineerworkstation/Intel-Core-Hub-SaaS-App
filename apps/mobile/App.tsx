import { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { View, ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { supabase } from './lib/supabase'
import { AuthScreen } from './screens/AuthScreen'
import { DashboardScreen } from './screens/DashboardScreen'
import { ServicesScreen } from './screens/ServicesScreen'
import { AIAssistantScreen } from './screens/AIAssistantScreen'
import { CRMScreen } from './screens/CRMScreen'
import { MarketingScreen } from './screens/MarketingScreen'
import { ProfileScreen } from './screens/ProfileScreen'
import { VulnerabilityScreen } from './screens/VulnerabilityScreen'
import { PlansScreen } from './screens/PlansScreen'
import { loadCurrency } from './lib/pricing'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopColor: '#e2e8f0',
          paddingBottom: 8,
          paddingTop: 8,
          height: 65,
          shadowColor: '#0c90e9',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.1,
          shadowRadius: 12,
          elevation: 10,
        },
        tabBarActiveTintColor: '#0c90e9',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap
          switch (route.name) {
            case 'Home': iconName = focused ? 'home' : 'home-outline'; break
            case 'Services': iconName = focused ? 'grid' : 'grid-outline'; break
            case 'AI': iconName = focused ? 'chatbubbles' : 'chatbubbles-outline'; break
            case 'CRM': iconName = focused ? 'people' : 'people-outline'; break
            case 'More': iconName = focused ? 'ellipsis-horizontal' : 'ellipsis-horizontal-outline'; break
            default: iconName = 'ellipse'
          }
          return <Ionicons name={iconName} size={22} color={color} />
        },
      })}
    >
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Services" component={ServicesScreen} />
      <Tab.Screen name="AI" component={AIAssistantScreen} options={{ tabBarLabel: 'AI Chat' }} />
      <Tab.Screen name="CRM" component={CRMScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  )
}

function MoreScreen({ navigation }: any) {
  const menuItems = [
    { name: 'Plans & Pricing', icon: 'card', screen: 'Plans', color: '#8b5cf6' },
    { name: 'Marketing', icon: 'megaphone', screen: 'Marketing', color: '#22c55e' },
    { name: 'Security Scan', icon: 'shield-checkmark', screen: 'Vulnerability', color: '#ef4444' },
    { name: 'Profile', icon: 'person', screen: 'Profile', color: '#0c90e9' },
  ]

  return (
    <View style={{ flex: 1, backgroundColor: '#f8fafc', paddingTop: 60, paddingHorizontal: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#0f172a', marginBottom: 24 }}>More</Text>
      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.name}
          activeOpacity={0.7}
          onPress={() => navigation.navigate(item.screen)}
          style={{
            flexDirection: 'row', alignItems: 'center', backgroundColor: 'white',
            borderRadius: 16, padding: 16, marginBottom: 12,
            shadowColor: '#0c90e9', shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
          }}
        >
            <View style={{
              width: 44, height: 44, borderRadius: 12,
              backgroundColor: `${item.color}15`, justifyContent: 'center', alignItems: 'center', marginRight: 14,
            }}>
              <Ionicons name={item.icon as any} size={22} color={item.color} />
            </View>
            <Text style={{ flex: 1, fontSize: 16, fontWeight: '500', color: '#0f172a' }}>{item.name}</Text>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
        </TouchableOpacity>
      ))}
    </View>
  )
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    void loadCurrency()
    checkSession()
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => { setIsAuthenticated(!!session) }
    )
    return () => subscription.unsubscribe()
  }, [])

  const checkSession = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      setIsAuthenticated(!!session)
    } catch (error) {
      console.error('Session check error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <LinearGradient colors={['#0c90e9', '#015aa2', '#0b416e']} style={styles.loadingContainer}>
        <View style={styles.loadingContent}>
          <View style={styles.logo}>
            <View style={styles.logoInner}>
              <Text style={styles.logoText}>IC</Text>
            </View>
          </View>
          <ActivityIndicator size="large" color="#ffffff" style={{ marginTop: 24 }} />
          <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12, fontSize: 14 }}>Loading IntelCore...</Text>
        </View>
      </LinearGradient>
    )
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isAuthenticated ? (
            <Stack.Screen name="Auth" component={AuthScreen} />
          ) : (
            <>
              <Stack.Screen name="MainTabs" component={MainTabs} />
              <Stack.Screen name="Marketing" component={MarketingScreen} />
              <Stack.Screen name="Vulnerability" component={VulnerabilityScreen} />
              <Stack.Screen name="Profile" component={ProfileScreen} />
              <Stack.Screen name="Plans" component={PlansScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  loadingContainer: { flex: 1 },
  loadingContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  logo: { width: 80, height: 80, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  logoInner: { width: 70, height: 70, borderRadius: 16, backgroundColor: '#0c90e9', justifyContent: 'center', alignItems: 'center' },
  logoText: { color: 'white', fontSize: 28, fontWeight: 'bold' },
})
