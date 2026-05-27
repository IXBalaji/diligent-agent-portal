import { useState } from 'react'
import { PageBanner } from '../../../shared/components/layout/PageBanner'

export function AgentLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('')
  const [forgotUsernameEmail, setForgotUsernameEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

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
        body: JSON.stringify({ email: forgotPasswordEmail }),
      })

      if (!response.ok) throw new Error('Failed to send reset email')
      setMessage({ type: 'success', text: 'Password reset instructions have been sent to your email.' })
      setForgotPasswordEmail('')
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
        body: JSON.stringify({ email: forgotUsernameEmail }),
      })

      if (!response.ok) throw new Error('Failed to send username')
      setMessage({ type: 'success', text: 'Your username has been sent to your email address.' })
      setForgotUsernameEmail('')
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
        {/* Page heading and description */}
        <h2 className="mb-4">Agent Portal</h2>
        <p className="mb-4">
          The Agent Portal has been designed exclusively for our agents and includes: free online
          searches, 24/7 tenancy updates, bespoke forms, the ability to send &amp; receive secure online
          application forms, download reports and more!
        </p>

        <p className="mb-2">
          We are constantly looking at ways to improve the user experience and have recently compiled
          a series of "how to" videos for use with the Agent Portal service.
        </p>
        <p className="mb-4">
          Please click on the relevant link below to play the appropriate video. After watching the
          video, please click on the back button to return to Agent Portal screen.
        </p>

        {/* Video links - plain, no background */}
        <div className="mb-8">
          <a href="https://www.youtube.com/watch?v=IP75OGOM6iA" target="_blank" rel="noopener noreferrer" className="mb-1 block">
            Creating a new property enquiry and sending a full reference application link
          </a>
          <a href="https://www.youtube.com/watch?v=W5xDnp67Uyc" target="_blank" rel="noopener noreferrer" className="mb-1 block">
            Adding a further tenant or guarantor to an existing property enquiry
          </a>
          <a href="https://www.youtube.com/watch?v=KAgs99WJWik" target="_blank" rel="noopener noreferrer" className="mb-1 block">
            Re-issuing an application form link
          </a>
          <a href="https://www.youtube.com/watch?v=fHl4vIokfDs" target="_blank" rel="noopener noreferrer" className="mb-1 block">
            Tracking the progress of pending applications
          </a>
          <a href="https://www.youtube.com/watch?v=nULlObVgqhA" target="_blank" rel="noopener noreferrer" className="mb-1 block">
            Submitting applications to Diligent
          </a>
          <a href="https://www.youtube.com/watch?v=BXxoKOLvgBs" target="_blank" rel="noopener noreferrer" className="mb-1 block">
            Checking the referencing progress of submitted applications and obtaining copy reports etc.
          </a>
        </div>

        {/* Login Widget */}
        <div className="mx-auto w-2/3">
          <div className="widget no_image form">
            <h3 className="widget_title">Agent Portal</h3>
            <div className="widget_body widget_id3">
              {message && (
                <p className={`mb-3 text-sm ${message.type === 'success' ? 'text-green-700' : 'text-red-600'}`}>
                  {message.text}
                </p>
              )}

              {/* Login form */}
              <form onSubmit={handleLogin}>
                <div className="mb-1 flex items-center">
                  <label htmlFor="login_username" className="inline w-1/4 shrink-0">Username</label>
                  <div className="w-3/4">
                    <input
                      type="text"
                      id="login_username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Insert Your Username"
                      required
                    />
                  </div>
                </div>
                <div className="mb-1 flex items-center" style={{ fontSize: '12px' }}>
                  <label htmlFor="login_password" className="inline w-1/4 shrink-0">Password</label>
                  <div className="flex w-3/4">
                    <input
                      type="password"
                      id="login_password"
                      className="flex-1"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Insert Your Password"
                      required
                    />
                    <button type="submit" className="go-btn shrink-0" disabled={isLoading} aria-label="Login">&gt;</button>
                  </div>
                </div>
              </form>

              {/* Separator */}
              <hr className="my-3" />

              {/* Forgot Password */}
              <form onSubmit={handleForgotPassword} className="mb-1 flex items-center">
                <label className="inline w-[42%] shrink-0">Forgotten your Password?</label>
                <label className="inline w-[17%] shrink-0">Email</label>
                <div className="flex w-[33%]">
                  <input
                    type="text"
                    className="flex-1"
                    value={forgotPasswordEmail}
                    onChange={(e) => setForgotPasswordEmail(e.target.value)}
                    placeholder="Insert Your Email"
                    required
                  />
                  <button type="submit" className="go-btn shrink-0" disabled={isLoading} aria-label="Reset password">&gt;</button>
                </div>
              </form>

              {/* Forgot Username */}
              <form onSubmit={handleForgotUsername} className="mb-3 flex items-center">
                <label className="inline w-[42%] shrink-0">Forgotten your Username?</label>
                <label className="inline w-[17%] shrink-0">Email</label>
                <div className="flex w-[33%]">
                  <input
                    type="text"
                    className="flex-1"
                    value={forgotUsernameEmail}
                    onChange={(e) => setForgotUsernameEmail(e.target.value)}
                    placeholder="Insert Your Email"
                    required
                  />
                  <button type="submit" className="go-btn shrink-0" disabled={isLoading} aria-label="Retrieve username">&gt;</button>
                </div>
              </form>

              <p><small>If you have access to the agent functionality please enter your Username &amp; Password.</small></p>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

