import { useState } from 'react'
import { PageBanner } from '../components/layout/PageBanner'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Textarea } from '../components/ui/Textarea'
import type { AgentRegistrationData } from '../types/forms'

export function AgentRegistrationPage() {
  const [formData, setFormData] = useState<AgentRegistrationData>({
    companyName: '',
    tradingName: '',
    contactFirstName: '',
    contactSurname: '',
    email: '',
    telephone: '',
    address: '',
    postcode: '',
    numberOfBranches: undefined,
    currentReferencer: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? (value ? parseInt(value, 10) : undefined) : value,
    }))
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
      <PageBanner fallbackSrc="/images/banners/banner_letting_agents.jpg" />

      <div className="mx-auto max-w-[960px] px-4 py-8 md:px-6 md:py-12">
        <h1 className="mb-2 text-2xl font-bold text-primary-dark md:text-3xl">
          Letting Agent Registration
        </h1>
        <p className="mb-8 text-text-secondary">
          To register with Diligent and start benefitting from our services, please complete the
          form below. Once registered, you will be provided with your unique login credentials.
        </p>

        {submitted ? (
          <div className="animate-fade-in mx-auto max-w-lg rounded-lg border border-green-200 bg-green-50 p-8 text-center">
            <h3 className="mb-2 font-heading text-xl font-bold text-green-800">
              Registration Submitted
            </h3>
            <p className="text-sm text-green-700">
              Thank you for registering with Diligent. Your application is being reviewed and we will
              be in touch shortly with your login details.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-6">
            <fieldset className="rounded-lg border border-border p-6">
              <legend className="px-2 font-heading text-lg font-bold text-primary-dark">
                Company Details
              </legend>
              <div className="space-y-4">
                <Input
                  label="Company Name"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  placeholder="Your company's registered name"
                />
                <Input
                  label="Trading Name (if different)"
                  name="tradingName"
                  value={formData.tradingName || ''}
                  onChange={handleChange}
                  placeholder="Trading name"
                />
                <Textarea
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="Full company address"
                  rows={3}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Postcode"
                    name="postcode"
                    value={formData.postcode}
                    onChange={handleChange}
                    required
                    placeholder="e.g. EN6 4RY"
                  />
                  <Input
                    label="Number of Branches"
                    name="numberOfBranches"
                    type="number"
                    min="1"
                    value={formData.numberOfBranches?.toString() || ''}
                    onChange={handleChange}
                    placeholder="e.g. 3"
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-lg border border-border p-6">
              <legend className="px-2 font-heading text-lg font-bold text-primary-dark">
                Contact Details
              </legend>
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="First Name"
                    name="contactFirstName"
                    value={formData.contactFirstName}
                    onChange={handleChange}
                    required
                    placeholder="Contact first name"
                  />
                  <Input
                    label="Surname"
                    name="contactSurname"
                    value={formData.contactSurname}
                    onChange={handleChange}
                    required
                    placeholder="Contact surname"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="contact@company.com"
                  />
                  <Input
                    label="Telephone"
                    name="telephone"
                    type="tel"
                    value={formData.telephone}
                    onChange={handleChange}
                    required
                    placeholder="Phone number"
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="rounded-lg border border-border p-6">
              <legend className="px-2 font-heading text-lg font-bold text-primary-dark">
                Additional Information
              </legend>
              <Input
                label="Current Referencing Provider (if any)"
                name="currentReferencer"
                value={formData.currentReferencer || ''}
                onChange={handleChange}
                placeholder="e.g. None, Other provider name"
              />
            </fieldset>

            {error && (
              <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
                {error}
              </div>
            )}

            <Button type="submit" isLoading={isLoading} size="lg">
              Submit Registration
            </Button>
          </form>
        )}
      </div>
    </article>
  )
}
