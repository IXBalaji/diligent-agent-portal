import { useState } from 'react'
import { PageBanner } from '../../../shared/components/layout/PageBanner'
import { Button } from '../../../shared/components/ui/Button'
import { Input } from '../../../shared/components/ui/Input'
import { Textarea } from '../../../shared/components/ui/Textarea'
import type { ContactFormData } from '../../../shared/types/forms'

export function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: '',
    surname: '',
    company: '',
    email: '',
    telephone: '',
    message: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Failed to submit form')

      setSubmitted(true)
    } catch {
      setError('Unable to submit your message. Please try again later.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <article>
      <PageBanner fallbackSrc="/images/banners/banner_contact_us.jpg" />

      <div className="mx-auto max-w-[960px] px-4 py-8 md:px-6 md:py-12">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Contact Form */}
          <div className="flex-1 lg:w-7/12">
            <h1 className="mb-6 text-2xl font-bold text-primary-dark md:text-3xl">
              Contact Us
            </h1>

            {submitted ? (
              <div className="animate-fade-in rounded-lg border border-green-200 bg-green-50 p-6 text-center">
                <h3 className="mb-2 font-heading text-lg font-bold text-green-800">
                  Thank you for your message
                </h3>
                <p className="text-sm text-green-700">
                  We will be in touch with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Your first name"
                  />
                  <Input
                    label="Surname"
                    name="surname"
                    value={formData.surname}
                    onChange={handleChange}
                    required
                    placeholder="Your surname"
                  />
                </div>

                <Input
                  label="Company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                  />
                  <Input
                    label="Telephone"
                    name="telephone"
                    type="tel"
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                  />
                </div>

                <Textarea
                  label="Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="How can we help you?"
                  rows={5}
                />

                {error && (
                  <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
                    {error}
                  </div>
                )}

                <Button type="submit" isLoading={isLoading} size="lg">
                  Send Message
                </Button>
              </form>
            )}
          </div>

          {/* Map & Address */}
          <div className="lg:w-5/12">
            <div className="sticky top-20 space-y-6">
              {/* Google Map Embed */}
              <div className="aspect-square w-full overflow-hidden rounded-lg border border-border shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2468.5!2d-0.1!3d51.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCuffley%2C+Hertfordshire!5e0!3m2!1sen!2suk!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Diligent office location"
                />
              </div>

              {/* Contact Details */}
              <div className="rounded-lg border border-border bg-white p-5 shadow-sm">
                <h3 className="mb-3 font-heading text-lg font-bold text-primary-dark">
                  Our Office
                </h3>
                <address className="space-y-2 text-sm not-italic text-text-secondary">
                  <p>Sopers House</p>
                  <p>Sopers Road</p>
                  <p>Cuffley EN6 4RY</p>
                  <p className="pt-2">United Kingdom</p>
                </address>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

