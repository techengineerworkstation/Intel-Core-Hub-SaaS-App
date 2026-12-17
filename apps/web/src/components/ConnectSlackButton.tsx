import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BoltIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import { Button } from './ui/Button'
import { postEdge } from '../lib/edgeApi'
import { useAppStore } from '../store/useAppStore'

interface ConnectSlackButtonProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Connects a customer's Slack workspace through Composio.
 *
 * The Composio API key lives in the edge Worker, so the browser only ever
 * receives a hosted authorization URL to open — no credential ships in the
 * bundle, and Slack's OAuth handshake stays on Composio's side.
 */
export const ConnectSlackButton = ({ className, size = 'md' }: ConnectSlackButtonProps) => {
  const navigate = useNavigate()
  const { user } = useAppStore()
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const connect = async () => {
    if (!user) {
      navigate('/auth')
      return
    }

    setStatus('loading')
    setMessage('')
    try {
      const result = await postEdge<{ url: string }>('/composio/link', {
        toolkit: 'slack',
        userId: user.id,
        redirectUrl: `${window.location.origin}/about`,
      })

      if (!result.url) throw new Error('No authorization URL returned.')

      // Composio completes the OAuth handshake, then sends the user back here.
      window.open(result.url, '_blank', 'noopener,noreferrer')
      setStatus('idle')
    } catch (err) {
      setStatus('error')
      setMessage(
        err instanceof Error && err.message
          ? err.message
          : 'Could not start the Slack connection. Please try again.',
      )
    }
  }

  return (
    <div className={className}>
      <Button
        onClick={() => void connect()}
        isLoading={status === 'loading'}
        disabled={status === 'loading'}
        size={size}
        leftIcon={<BoltIcon className="w-4 h-4" />}
        rightIcon={<ArrowTopRightOnSquareIcon className="w-4 h-4" />}
      >
        {status === 'loading' ? 'Opening Slack…' : 'Connect Slack'}
      </Button>
      {status === 'error' && (
        <p className="mt-2 text-xs text-error-600" role="alert">
          {message}
        </p>
      )}
    </div>
  )
}

export default ConnectSlackButton
