import { useState } from 'react'
import { PageBanner } from '../../../shared/components/layout/PageBanner'
import { Button } from '../../../shared/components/ui/Button'
import { Input } from '../../../shared/components/ui/Input'

type FormMode = 'login' | 'forgotPassword' | 'forgotUsername'

export function AgentLoginPage() {
  const [mode, setMode] = useState<FormMode>('login')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Login form state
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  // Forgot password/username form state
  const [email, setEmail] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Invalid username or password')
      }

      const data = await response.json()
      // Store token and redirect to agent portal
      localStorage.setItem('accessToken', data.accessToken)
      localStorage.setItem('refreshToken', data.refreshToken)
      window.location.href = '/portal'
    } catch (err) {
      setMessage({ type: 'error', text: err instanceof Error ? err.message : 'Login failed' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) throw new Error('Failed to send reset email')

      setMessage({ type: 'success', text: 'Password reset instructions have been sent to your email.' })
      setEmail('')
    } catch {
      setMessage({ type: 'error', text: 'Unable to process your request. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleForgotUsername = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)
    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/forgot-username', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) throw new Error('Failed to send username')

      setMessage({ type: 'success', text: 'Your username has been sent to your email address.' })
      setEmail('')
    } catch {
      setMessage({ type: 'error', text: 'Unable to process your request. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <article>
      <PageBanner fallbackSrc="/images/banners/banner_letting_agents2.jpg" />

      <div className="mx-auto max-w-[960px] px-4 py-8 md:px-6 md:py-12">
        <h1 className="mb-2 text-2xl font-bold text-primary-dark md:text-3xl">Agent Portal</h1>
        <p className="mb-8 text-text-secondary">
          The Agent Portal has been designed exclusively for our agents and includes: free online
          searches, 24/7 tenancy updates, bespoke forms, the ability to send & receive secure online
          application forms, download reports and more!
        </p>

        {/* How-to Videos Section */}
        <div className="mb-8 rounded-lg border border-border bg-footer-bg p-6">
          <p className="mb-4 text-sm text-text-secondary">
            We have compiled a series of "how to" videos for use with the Agent Portal service:
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="https://www.youtube.com/watch?v=IP75OGOM6iA" target="_blank" rel="noopener noreferrer" className="text-primary-dark hover:text-accent">
                Creating a new property enquiry and sending a full reference application link
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=W5xDnp67Uyc" target="_blank" rel="noopener noreferrer" className="text-primary-dark hover:text-accent">
                Adding a further tenant or guarantor to an existing property enquiry
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=KAgs99WJWik" target="_blank" rel="noopener noreferrer" className="text-primary-dark hover:text-accent">
                Re-issuing an application form link
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=fHl4vIokfDs" target="_blank" rel="noopener noreferrer" className="text-primary-dark hover:text-accent">
                Tracking the progress of pending applications
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=nULlObVgqhA" target="_blank" rel="noopener noreferrer" className="text-primary-dark hover:text-accent">
                Submitting applications to Diligent
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/watch?v=BXxoKOLvgBs" target="_blank" rel="noopener noreferrer" className="text-primary-dark hover:text-accent">
                Checking the referencing progress of submitted applications and obtaining copy reports
              </a>
            </li>
          </ul>
        </div>

        {/* Login Section */}
        <div className="mx-auto max-w-md">
          <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-center font-heading text-xl font-bold text-primary-dark">
              Agent Portal
            </h2>

            {/* Status Message */}
            {message && (
              <div
                className={`mb-4 rounded-md p-3 text-sm ${
                  message.type === 'success'
                    ? 'border border-green-200 bg-green-50 text-green-800'
                    : 'border border-red-200 bg-red-50 text-red-800'
                }`}
                role="alert"
              >
                {message.text}
              </div>
            )}

            {/* Login Form */}
            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <Input
                  label="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                  placeholder="Enter your username"
                />
                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                />
                <Button type="submit" isLoading={isLoading} className="w-full">
                  Go
                </Button>
                <div className="flex justify-between pt-2 text-xs">
                  <button
                    type="button"
                    onClick={() => { setMode('forgotPassword'); setMessage(null) }}
                    className="text-primary-dark hover:text-accent"
                  >
                    Forgotten your Password?
                  </button>
                  <button
                    type="button"
                    onClick={() => { setMode('forgotUsername'); setMessage(null) }}
                    className="text-primary-dark hover:text-accent"
                  >
                    Forgotten your Username?
                  </button>
                </div>
              </form>
            )}

            {/* Forgot Password Form */}
            {mode === 'forgotPassword' && (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <p className="text-sm text-text-secondary">
                  Enter your email address and we'll send you password reset instructions.
                </p>
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email address"
                />
                <Button type="submit" isLoading={isLoading} className="w-full">
                  Go
                </Button>
                <button
                  type="button"
                  onClick={() => { setMode('login'); setMessage(null) }}
                  className="block w-full pt-2 text-center text-xs text-primary-dark hover:text-accent"
                >
                  Back to login
                </button>
              </form>
            )}

            {/* Forgot Username Form */}
            {mode === 'forgotUsername' && (
              <form onSubmit={handleForgotUsername} className="space-y-4">
                <p className="text-sm text-text-secondary">
                  Enter your email address and we'll send you your username.
                </p>
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email address"
                />
                <Button type="submit" isLoading={isLoading} className="w-full">
                  Go
                </Button>
                <button
                  type="button"
                  onClick={() => { setMode('login'); setMessage(null) }}
                  className="block w-full pt-2 text-center text-xs text-primary-dark hover:text-accent"
                >
                  Back to login
                </button>
              </form>
            )}
          </div>

          {/* Additional Info */}
          <p className="mt-4 text-center text-xs text-text-light">
            If you have access to the agent functionality please enter your Username & Password.
          </p>
        </div>
      </div>
    </article>
  )
}

