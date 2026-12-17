import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { EyeIcon, EyeSlashIcon, ShieldCheckIcon, CpuChipIcon, EnvelopeIcon } from '@heroicons/react/24/outline'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { signInWithEmail, signUpWithEmail, signInWithGoogle, signInWithApple, supabase } from '../../lib/supabase'
import { postEdge, isEdgeConfigured } from '../../lib/edgeApi'

interface AuthFormProps {
  onAuthSuccess?: () => void
}

type AuthMode = 'signin' | 'signup'
type MfaStep = 'none' | 'email' | 'totp' | 'totp-setup'
type MfaMethod = 'email' | 'totp'

export const AuthForm = ({ onAuthSuccess }: AuthFormProps) => {
  const [mode, setMode] = useState<AuthMode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // MFA state
  const [mfaStep, setMfaStep] = useState<MfaStep>('none')
  const [mfaMethod, setMfaMethod] = useState<MfaMethod>('email')
  const [mfaCode, setMfaCode] = useState('')
  const [mfaLoading, setMfaLoading] = useState(false)
  const [mfaError, setMfaError] = useState('')
  const [totpSecret, setTotpSecret] = useState('')
  const [totpOtpauth, setTotpOtpauth] = useState('')
  const [accessToken, setAccessToken] = useState('')

  const ALLOWED_EMAIL = 'engribecpo@gmail.com'

  const isAllowedEmail = (emailAddress: string): boolean => {
    return emailAddress.trim().toLowerCase() === ALLOWED_EMAIL
  }

  // After email/password success, check if MFA is required
  const checkMfaRequired = async (token: string) => {
    setAccessToken(token)
    try {
      const status = await postEdge<{ email: boolean; totp: boolean }>('/mfa/status', { accessToken: token })
      if (status.email || status.totp) {
        // MFA required — show appropriate step
        if (status.totp) {
          setMfaStep('totp')
          setMfaMethod('totp')
        } else {
          setMfaStep('email')
          setMfaMethod('email')
        }
      } else {
        // No MFA configured — proceed directly
        onAuthSuccess?.()
      }
    } catch {
      // If edge API unavailable, skip MFA check (fail-open for now)
      onAuthSuccess?.()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (!isAllowedEmail(email)) {
        setError('Access is restricted. Only engribecpo@gmail.com can sign up or sign in.')
        return
      }

      if (mode === 'signin') {
        const { session } = await signInWithEmail(email, password)
        if (session?.access_token) {
          await checkMfaRequired(session.access_token)
        }
      } else {
        const { session } = await signUpWithEmail(email, password, fullName)
        if (session?.access_token) {
          await checkMfaRequired(session.access_token)
        }
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialSignIn = async (provider: 'google' | 'apple') => {
    try {
      const result = provider === 'google'
        ? await signInWithGoogle()
        : await signInWithApple()
      // OAuth returns { provider, url } - session will be established via callback
      // The actual auth will happen through the auth state listener
    } catch (err: any) {
      setError(err.message || `${provider} sign in failed`)
    }
  }

  const sendMfaCode = async () => {
    if (!accessToken) return
    setMfaLoading(true)
    setMfaError('')
    try {
      await postEdge('/mfa/email/send', { accessToken })
      setMfaStep('email')
      setMfaMethod('email')
    } catch (err: any) {
      setMfaError(err.message || 'Could not send code. Please try again.')
    } finally {
      setMfaLoading(false)
    }
  }

  const verifyMfaCode = async () => {
    if (!accessToken || mfaCode.trim().length !== 6) return
    setMfaLoading(true)
    setMfaError('')
    try {
      const endpoint = mfaStep === 'totp-setup' ? '/mfa/totp/verify' : '/mfa/email/verify'
      const result = await postEdge<{ verified: boolean }>(endpoint, { accessToken, code: mfaCode })
      if (result.verified) {
        if (mfaStep === 'totp-setup') {
          // TOTP now enrolled, proceed to app
          onAuthSuccess?.()
        } else {
          onAuthSuccess?.()
        }
      } else {
        setMfaError('Invalid code. Please try again.')
      }
    } catch (err: any) {
      setMfaError(err.message || 'Verification failed. Please try again.')
    } finally {
      setMfaLoading(false)
    }
  }

  const setupTotp = async () => {
    if (!accessToken) return
    setMfaLoading(true)
    setMfaError('')
    try {
      const result = await postEdge<{ secret: string; otpauth: string }>('/mfa/totp/setup', {
        accessToken,
        email,
      })
      setTotpSecret(result.secret)
      setTotpOtpauth(result.otpauth)
      setMfaStep('totp-setup')
      setMfaMethod('totp')
    } catch (err: any) {
      setMfaError(err.message || 'Could not set up authenticator. Please try again.')
    } finally {
      setMfaLoading(false)
    }
  }

  const backToAuth = () => {
    setMfaStep('none')
    setMfaCode('')
    setMfaError('')
    setTotpSecret('')
    setTotpOtpauth('')
    setAccessToken('')
  }

  // Clean up on unmount
  useEffect(() => () => {
    if (mfaStep !== 'none' && accessToken) {
      // Don't auto-clean — user may refresh during MFA
    }
  }, [])

  if (mfaStep !== 'none') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-mesh px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <img src="/intelcore-logo.svg" alt="IntelCore" className="w-20 h-20 mb-4 shadow-glow" />
            <h1 className="text-3xl font-bold text-metallic-900">IntelCore</h1>
          </div>

          <div className="bg-white rounded-2xl shadow-metallic-xl p-8">
            <button
              onClick={backToAuth}
              className="absolute top-4 right-4 text-metallic-400 hover:text-metallic-600"
              aria-label="Back to sign in"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {mfaStep === 'totp-setup' ? (
              <>
                <div className="flex items-center gap-3 mb-6 text-center">
                  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mx-auto">
                    <CpuChipIcon className="w-7 h-7 text-primary-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-metallic-900">Set up Authenticator</h2>
                    <p className="text-metallic-500 text-sm">Scan the QR code or enter the key manually</p>
                  </div>
                </div>

                {totpOtpauth && (
                  <div className="text-center mb-6">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(totpOtpauth)}`}
                      alt="TOTP QR Code"
                      className="mx-auto mb-4 rounded-lg border border-metallic-200 bg-white p-2"
                    />
                    <p className="text-sm text-metallic-500 mb-2">Can't scan? Enter this key manually:</p>
                    <code className="px-3 py-2 bg-metallic-100 rounded-lg text-sm font-mono text-metallic-900 tracking-wider block max-w-xs mx-auto">
                      {totpSecret.match(/.{1,4}/g)?.join(' ') || totpSecret}
                    </code>
                  </div>
                )}

                <div className="space-y-4">
                  <Input
                    label="6-digit code from your authenticator app"
                    type="text"
                    placeholder="123456"
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                    autoComplete="one-time-code"
                    required
                  />
                  {mfaError && (
                    <div className="p-3 bg-error-50 border border-error-200 rounded-xl text-error-600 text-sm">
                      {mfaError}
                    </div>
                  )}
                  <Button
                    className="w-full"
                    isLoading={mfaLoading}
                    onClick={verifyMfaCode}
                    disabled={mfaCode.length !== 6 || mfaLoading}
                  >
                    Verify & Continue
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full"
                    size="sm"
                    onClick={backToAuth}
                  >
                    Back
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6 text-center">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto ${
                    mfaMethod === 'email' ? 'bg-primary-100' : 'bg-purple-100'
                  }`}>
                    {mfaMethod === 'email' ? (
                      <EnvelopeIcon className="w-7 h-7 text-primary-600" />
                    ) : (
                      <CpuChipIcon className="w-7 h-7 text-purple-600" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-metallic-900">Verify Your Identity</h2>
                    <p className="text-metallic-500 text-sm">
                      {mfaMethod === 'email'
                        ? `We sent a 6-digit code to ${email}`
                        : 'Enter the code from your authenticator app'}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <Input
                    label="6-digit verification code"
                    type="text"
                    placeholder="123456"
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                    autoComplete="one-time-code"
                    required
                  />
                  {mfaError && (
                    <div className="p-3 bg-error-50 border border-error-200 rounded-xl text-error-600 text-sm">
                      {mfaError}
                    </div>
                  )}
                  <Button
                    className="w-full"
                    isLoading={mfaLoading}
                    onClick={verifyMfaCode}
                    disabled={mfaCode.length !== 6 || mfaLoading}
                  >
                    Verify & Continue
                  </Button>

                  {mfaMethod === 'email' && isEdgeConfigured && (
                    <Button
                      variant="secondary"
                      className="w-full"
                      onClick={sendMfaCode}
                      isLoading={mfaLoading}
                    >
                      Resend Code
                    </Button>
                  )}

                  {mfaMethod === 'email' && (
                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={setupTotp}
                    >
                      <ShieldCheckIcon className="w-4 h-4 mr-2" />
                      Use Authenticator App Instead
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    className="w-full"
                    size="sm"
                    onClick={backToAuth}
                  >
                    Back to Sign In
                  </Button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-mesh px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <img src="/intelcore-logo.svg" alt="IntelCore" className="w-20 h-20 mb-4 shadow-glow" />
          <h1 className="text-3xl font-bold text-metallic-900">IntelCore</h1>
          <p className="text-metallic-500 mt-1">Enterprise Intelligence SaaS</p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-2xl shadow-metallic-xl p-8">
          <h2 className="text-2xl font-bold text-metallic-900 mb-6">
            {mode === 'signin' ? 'Welcome back' : 'Create account'}
          </h2>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => handleSocialSignIn('google')}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border-2 border-metallic-200 rounded-xl font-medium text-metallic-700 hover:border-metallic-300 hover:bg-metallic-50 transition-all duration-200"
              disabled={isLoading}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </button>

            <button
              onClick={() => handleSocialSignIn('apple')}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-black text-white rounded-xl font-medium hover:bg-metallic-800 transition-all duration-200"
              disabled={isLoading}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Continue with Apple
            </button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-metallic-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-metallic-500">or continue with email</span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-error-50 border border-error-200 rounded-xl text-error-600 text-sm">
              {error}
            </div>
          )}

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <Input
                label="Full Name"
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            )}
            <Input
              label="Email"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-metallic-400 hover:text-metallic-600"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                }
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              isLoading={isLoading}
            >
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          {/* Toggle Mode */}
          <p className="mt-6 text-center text-sm text-metallic-600">
            {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}{' '}
            <button
              onClick={() => {
                setMode(mode === 'signin' ? 'signup' : 'signin')
                setError('')
              }}
              className="font-semibold text-primary-600 hover:text-primary-700"
            >
              {mode === 'signin' ? 'Sign up' : 'Sign in'}
            </button>
          </p>

          {!isEdgeConfigured && (
            <p className="mt-4 text-center text-xs text-metallic-400">
              MFA unavailable — edge API not configured
            </p>
          )}
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-metallic-500">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </motion.div>
    </div>
  )
}

export default AuthForm