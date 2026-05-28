import { useState } from 'react'

export function NewPropertyEnquiryPage() {
  const [tenancyTerm, setTenancyTerm] = useState('')
  const [termType, setTermType] = useState<'months' | 'weeks'>('months')

  return (
    <div className="px-[15px] py-4">
      <ul className="crumbs">
        <li><a href="/insight-home">Home</a></li>
        <li>New Property Enquiry</li>
      </ul>

      <div className="widget no_image form">
        <h3 className="widget_title font-heading">New Property Enquiry</h3>
        <div className="widget_body widget_id7">
          <form id="new_property_enquiry_form" className="insight_form">
            <div className="mb-4">
              <label htmlFor="propertyAddress">Property Rental Address</label>
              <input
                type="text"
                id="propertyAddress"
                placeholder="Start typing an address..."
                autoComplete="off"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="tenancyTerm">Tenancy Term</label>
              <select
                id="tenancyTerm"
                value={tenancyTerm}
                onChange={(e) => setTenancyTerm(e.target.value)}
              >
                <option value="">Select...</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
              <div className="mt-2 flex gap-4">
                <label className="inline">
                  <input
                    type="radio"
                    name="termType"
                    value="months"
                    checked={termType === 'months'}
                    onChange={() => setTermType('months')}
                  /> Months
                </label>
                <label className="inline">
                  <input
                    type="radio"
                    name="termType"
                    value="weeks"
                    checked={termType === 'weeks'}
                    onChange={() => setTermType('weeks')}
                  /> Weeks
                </label>
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="totalRental">Total Monthly Rental (£)</label>
              <input
                type="text"
                id="totalRental"
                placeholder="0.00"
              />
            </div>

            <div className="flex gap-2 justify-end">
              <button type="reset" className="insight_btn insight_grey">Reset</button>
              <button type="submit" className="insight_btn insight_add_applicant">Add Tenant/Guarantor</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
