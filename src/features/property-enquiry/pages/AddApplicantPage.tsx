import { useState } from 'react'

export function AddApplicantPage() {
  const [activeTab, setActiveTab] = useState<'submitted' | 'pending'>('submitted')

  return (
    <div className="px-[15px] py-4">
      <ul className="crumbs">
        <li><a href="/insight-home">Home</a></li>
        <li>Add a Tenant/Guarantor to an existing Property Enquiry</li>
      </ul>

      <div className="help-info">
        <div className="accordion">
          <details>
            <summary>Help</summary>
            <div className="help-block">
              <p>Select a property enquiry below to add a tenant or guarantor.</p>
            </div>
          </details>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex gap-2 mb-4">
          <button
            className={`insight_btn ${activeTab === 'submitted' ? 'insight_purple' : 'insight_grey'}`}
            onClick={() => setActiveTab('submitted')}
          >
            Submitted Property Enquiries
          </button>
          <button
            className={`insight_btn ${activeTab === 'pending' ? 'insight_purple' : 'insight_grey'}`}
            onClick={() => setActiveTab('pending')}
          >
            Pending Property Enquiries
          </button>
        </div>

        {activeTab === 'submitted' && (
          <table className="table-data w-full">
            <thead>
              <tr>
                <th>Property Rental Address</th>
                <th>Enquiry No.</th>
                <th>Tenancy Term</th>
                <th>Total Monthly Rental</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={4} className="text-center py-4">No submitted enquiries found.</td>
              </tr>
            </tbody>
          </table>
        )}

        {activeTab === 'pending' && (
          <table className="table-data w-full">
            <thead>
              <tr>
                <th>Property Rental Address</th>
                <th>Tenancy Term</th>
                <th>Total Monthly Rental</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={3} className="text-center py-4">No pending enquiries found.</td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
