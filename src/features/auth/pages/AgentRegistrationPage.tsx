import { useState } from 'react'
import { PageBanner } from '../../../shared/components/layout/PageBanner'

export function AgentRegistrationPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    surname: '',
    telephone: '',
    email: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const response = await fetch('/api/agent-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.message || 'Registration failed')
      }

      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit registration. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <article>
      <PageBanner fallbackSrc="/images/banners/banner_letting_agents2.jpg" />

      <div className="mx-auto max-w-[960px] px-4 py-8 md:px-6 md:py-12">
        <p className="mb-4">
          Give your business the competitive edge by using Diligent's unique range of products and services.
        </p>
        <h5 className="mb-6 font-bold">
          *Please include at least one space within the contact telephone number when entering the information below.
        </h5>
        <div className="mx-auto max-w-2xl">
          <div className="widget no_image form">
            <h3 className="widget_title">Letting Agent Registration</h3>
            <div className="widget_body widget_id3">
              {submitted ? (
                <div className="p-4 text-center">
                  <p className="text-sm text-green-700">
                    Thank you for registering with Diligent. Your application is being reviewed and we will
                    be in touch shortly with your login details.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <label htmlFor="cf_firstname" className="w-[35%] shrink-0">First Name:</label>
                    <input
                      type="text"
                      id="cf_firstname"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Input Your First Name"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <label htmlFor="cf_surname" className="w-[35%] shrink-0">Surname:</label>
                    <input
                      type="text"
                      id="cf_surname"
                      name="surname"
                      value={formData.surname}
                      onChange={handleChange}
                      placeholder="Input Your Surname"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <label htmlFor="cf_tel" className="w-[35%] shrink-0">Phone Number:</label>
                    <input
                      type="text"
                      id="cf_tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      placeholder="Input Your Phone Number"
                      required
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <label htmlFor="cf_email" className="w-[35%] shrink-0">Email:</label>
                    <input
                      type="email"
                      id="cf_email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Input Your Email"
                      required
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600">{error}</p>
                  )}

                  <div className="text-right">
                    <button
                      type="submit"
                      className="submitBTN"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Submitting...' : 'Submit'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

