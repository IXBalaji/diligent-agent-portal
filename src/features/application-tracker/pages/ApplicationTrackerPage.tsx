import { useState } from 'react'
import { PageBanner } from '../../../shared/components/layout/PageBanner'
import { Button } from '../../../shared/components/ui/Button'
import { Input } from '../../../shared/components/ui/Input'
import type { ApplicationStatus } from '../../../shared/types/forms'

export function ApplicationTrackerPage() {
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [enquiryNumber, setEnquiryNumber] = useState('')
  const [agentCode, setAgentCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [results, setResults] = useState<ApplicationStatus[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResults(null)

    if (!agentCode) {
      setError('Agent Code is required')
      return
    }

    if (!dateOfBirth && !enquiryNumber) {
      setError('Please enter either a Date of Birth or Enquiry Number')
      return
    }

    setIsLoading(true)

    try {
      const params = new URLSearchParams()
      if (dateOfBirth) params.set('dateOfBirth', dateOfBirth)
      if (enquiryNumber) params.set('enquiryNumber', enquiryNumber)
      params.set('agentCode', agentCode)

      const response = await fetch(`/api/application-tracker?${params.toString()}`)

      if (!response.ok) {
        throw new Error('Unable to find matching applications')
      }

      const data = await response.json()
      setResults(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <article>
      <PageBanner fallbackSrc="/images/banners/banner_moving.jpg" />

      <div className="mx-auto max-w-[960px] px-4 py-8 md:px-6 md:py-12">
        <h1 className="mb-2 text-2xl font-bold text-primary-dark md:text-3xl">
          Tenant Checks - Application Checker
        </h1>
        <p className="mb-6 text-text-secondary">
          An update as to the progress of your application is available with our Application
          Tracker service.
        </p>

        <div className="mb-8 rounded-lg border border-border bg-footer-bg p-4 text-sm text-text-secondary">
          <p className="mb-2">
            <strong>INDIVIDUALS</strong> - please enter your date of birth along with the agent code
            supplied on the last page of your application form.
          </p>
          <p>
            <strong>COMPANIES</strong> - please enter the enquiry number along with the agent code
            supplied on the last page of the application form. The enquiry number is available from
            your agent.
          </p>
        </div>

        {/* Search Form */}
        <div className="mx-auto max-w-lg">
          <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-center font-heading text-xl font-bold text-primary-dark">
              Application Tracker
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Date of Birth"
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                helpText="For individual applicants"
              />

              <div className="flex items-center gap-3">
                <div className="flex-1 border-t border-border" />
                <span className="text-xs text-text-light">Or</span>
                <div className="flex-1 border-t border-border" />
              </div>

              <Input
                label="Enquiry Number"
                value={enquiryNumber}
                onChange={(e) => setEnquiryNumber(e.target.value)}
                helpText="For company applicants"
                placeholder="Enter enquiry number"
              />

              <Input
                label="Agent Code"
                value={agentCode}
                onChange={(e) => setAgentCode(e.target.value)}
                required
                placeholder="Enter agent code"
                helpText="Found on the last page of your application form"
              />

              {error && (
                <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
                  {error}
                </div>
              )}

              <Button type="submit" isLoading={isLoading} className="w-full">
                Submit
              </Button>
            </form>
          </div>
        </div>

        {/* Results */}
        {results && results.length > 0 && (
          <div className="mt-8 animate-fade-in">
            <h3 className="mb-4 font-heading text-lg font-bold text-primary-dark">
              Application Status
            </h3>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-primary-dark text-white">
                  <tr>
                    <th className="px-4 py-3 font-medium">Enquiry No.</th>
                    <th className="px-4 py-3 font-medium">Applicant</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Date Received</th>
                    <th className="px-4 py-3 font-medium">Last Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {results.map((result, index) => (
                    <tr key={index} className="hover:bg-footer-bg">
                      <td className="px-4 py-3">{result.enquiryNumber}</td>
                      <td className="px-4 py-3">{result.applicantName}</td>
                      <td className="px-4 py-3">
                        <span className="inline-block rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary-dark">
                          {result.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">{result.dateReceived}</td>
                      <td className="px-4 py-3">{result.lastUpdated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {results && results.length === 0 && (
          <div className="mt-8 rounded-lg border border-border bg-footer-bg p-6 text-center text-sm text-text-secondary">
            No matching applications found. Please check your details and try again.
          </div>
        )}
      </div>
    </article>
  )
}

