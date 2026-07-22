import { useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { View, ActivityIndicator, StyleSheet } from 'react-native'
import { supabase } from './lib/supabase'
import { AuthScreen } from './screens/AuthScreen'
import { DashboardScreen } from './screens/DashboardScreen'
import { ServicesScreen } from './screens/ServicesScreen'
import { ProfileScreen } from './screens/ProfileScreen'

const Stack = createNativeStackNavigator()

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    checkSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setIsAuthenticated(!!session)
      }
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
      <LinearGradient
        colors={['#0c90e9', '#015aa2', '#0b416e']}
        style={styles.loadingContainer}
      >
        <View style={styles.loadingContent}>
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <View style={styles.logoInner}>
                <View style={styles.logoText}>
                  <View style={styles.logoBar} />
                  <View style={[styles.logoBar, styles.logoBarShort]} />
                  <View style={styles.logoBar} />
                </View>
              </View>
            </View>
            <ActivityIndicator size="large" color="#ffffff" style={styles.spinner} />
          </View>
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
              <Stack.Screen name="Dashboard" component={DashboardScreen} />
              <Stack.Screen name="Services" component={ServicesScreen} />
              <Stack.Screen name="Profile" component={ProfileScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
  },
  loadingContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoInner: {
    width: 70,
    height: 70,
    borderRadius: 16,
    backgroundColor: '#0c90e9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  logoBar: {
    width: 4,
    height: 24,
    backgroundColor: 'white',
    borderRadius: 2,
  },
  logoBarShort: {
    height: 16,
  },
  spinner: {
    marginTop: 24,
  },
})
