import { useState } from 'react'
import { PageBanner } from '../../../shared/components/layout/PageBanner'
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
        <h2 className="mb-4">Tenant Checks - Application Checker</h2>
        <p className="mb-4">
          An update as to the progress of your application is available with our Application
          Tracker service.
        </p>

        <p className="mb-4">
          <strong>IINDIVIDUALS -</strong> please enter <strong>your date of birth</strong>{' '}
          <em>along with</em> <strong>the agent code</strong> supplied on the last page of your
          application form.
        </p>

        <p className="mb-8">
          <strong>COMPANIES -</strong> please enter <strong>the enquiry number</strong>{' '}
          <em>along with</em> <strong>the agent code</strong> supplied on the last page of the
          application form. The enquiry number is available from your agent.
        </p>

        {/* Application Tracker Widget */}
        <div className="mx-auto w-2/3">
          <div className="widget no_image form">
            <h3 className="widget_title">Application Tracker</h3>
            <div className="widget_body widget_id3">
              {error && (
                <p className="mb-3 text-sm text-red-600">{error}</p>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-1 flex items-center">
                  <label htmlFor="tracker_dob" className="inline w-1/4 shrink-0">Date of Birth:</label>
                  <div className="w-3/4">
                    <input
                      type="text"
                      id="tracker_dob"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      placeholder="DD/MM/YYYY"
                    />
                  </div>
                </div>

                <div className="mb-1">
                  <label className="inline">Or</label>
                </div>

                <div className="mb-1 flex items-center">
                  <label htmlFor="tracker_enquiry" className="inline w-1/4 shrink-0">Enquiry Number:</label>
                  <div className="w-3/4">
                    <input
                      type="text"
                      id="tracker_enquiry"
                      value={enquiryNumber}
                      onChange={(e) => setEnquiryNumber(e.target.value)}
                      placeholder="Input Enquiry Number"
                    />
                  </div>
                </div>

                <div className="mb-1">
                  <label className="inline">With</label>
                </div>

                <div className="mb-1 flex items-center">
                  <label htmlFor="tracker_agent" className="inline w-1/4 shrink-0">Agent Code:</label>
                  <div className="w-3/4">
                    <input
                      type="text"
                      id="tracker_agent"
                      value={agentCode}
                      onChange={(e) => setAgentCode(e.target.value)}
                      placeholder="Input Agent Code"
                      required
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="submit" className="submitBTN" disabled={isLoading}>
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Results */}
        {results && results.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-4">Application Status</h3>
            <div className="overflow-x-auto">
              <table>
                <thead>
                  <tr>
                    <th className="px-4 py-2">Enquiry No.</th>
                    <th className="px-4 py-2">Applicant</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Date Received</th>
                    <th className="px-4 py-2">Last Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result, index) => (
                    <tr key={index}>
                      <td className="px-4 py-2">{result.enquiryNumber}</td>
                      <td className="px-4 py-2">{result.applicantName}</td>
                      <td className="px-4 py-2">{result.status}</td>
                      <td className="px-4 py-2">{result.dateReceived}</td>
                      <td className="px-4 py-2">{result.lastUpdated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {results && results.length === 0 && (
          <p className="mt-8 text-center">
            No matching applications found. Please check your details and try again.
          </p>
        )}
      </div>
    </article>
  )
}

