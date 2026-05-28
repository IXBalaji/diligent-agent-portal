import { useState } from 'react'

export function FreeBasicCheckPage() {
  const [residentType, setResidentType] = useState<'uk' | 'overseas'>('uk')

  return (
    <div className="px-[15px] py-4">
      <ul className="crumbs">
        <li><a href="/insight-home">Home</a></li>
        <li>Free Basic Check</li>
      </ul>

      <div className="widget no_image form">
        <h3 className="widget_title font-heading">Free Basic Check</h3>
        <div className="widget_body widget_id3">
          <form id="FreeBasicCheck" className="insight_form">
            <fieldset>
              <legend className="form_middle_title_row">Personal Information</legend>

              <div className="mb-4">
                <label htmlFor="firstName">First Name</label>
                <input type="text" id="firstName" />
              </div>

              <div className="mb-4">
                <label htmlFor="surname">Surname</label>
                <input type="text" id="surname" />
              </div>

              <div className="mb-4">
                <label htmlFor="dob">Date of Birth</label>
                <div className="flex gap-2">
                  <input type="text" id="dobDay" placeholder="DD" className="w-16" maxLength={2} />
                  <input type="text" id="dobMonth" placeholder="MM" className="w-16" maxLength={2} />
                  <input type="text" id="dobYear" placeholder="YYYY" className="w-20" maxLength={4} />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="countryOfOrigin">Country of Origin</label>
                <select id="countryOfOrigin">
                  <option value="">Select...</option>
                  <option value="GB">United Kingdom</option>
                  <option value="IE">Ireland</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </fieldset>

            <fieldset>
              <legend className="form_middle_title_row">Address History</legend>

              <div className="mb-4 flex gap-4">
                <label className="inline">
                  <input
                    type="radio"
                    name="residentType"
                    value="uk"
                    checked={residentType === 'uk'}
                    onChange={() => setResidentType('uk')}
                  /> UK Resident
                </label>
                <label className="inline">
                  <input
                    type="radio"
                    name="residentType"
                    value="overseas"
                    checked={residentType === 'overseas'}
                    onChange={() => setResidentType('overseas')}
                  /> Overseas Resident
                </label>
              </div>

              {residentType === 'uk' && (
                <div id="uk_resident">
                  <div className="mb-4">
                    <label htmlFor="address">Address</label>
                    <input type="text" id="address" placeholder="Start typing an address..." />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="postcode">Postcode</label>
                    <input type="text" id="postcode" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="durationAtAddress">Duration At This Address</label>
                    <select id="durationAtAddress">
                      <option value="">Select...</option>
                      <option value="0-1">Less than 1 year</option>
                      <option value="1-3">1–3 years</option>
                      <option value="3+">3+ years</option>
                    </select>
                  </div>
                </div>
              )}

              {residentType === 'overseas' && (
                <div id="overseas_resident">
                  <div className="mb-4">
                    <label htmlFor="addressLine1">Address Line 1</label>
                    <input type="text" id="addressLine1" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="addressLine2">Address Line 2</label>
                    <input type="text" id="addressLine2" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="country">Country</label>
                    <select id="country">
                      <option value="">Select...</option>
                    </select>
                  </div>
                </div>
              )}
            </fieldset>

            <div className="flex justify-end">
              <button type="submit" className="insight_btn insight_purple">Submit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
