import { useState } from 'react'

export function PropertySearchPage() {
  const [activeTab, setActiveTab] = useState<'submitted' | 'pending'>('submitted')

  return (
    <div className="px-[15px] py-4">
      <ul className="crumbs">
        <li><a href="/insight-home">Home</a></li>
        <li>Property Application Search</li>
      </ul>

      <div className="help-info">
        <div className="accordion">
          <details>
            <summary>Help</summary>
            <div className="help-block">
              <p>Use this page to search your submitted and pending property enquiries.</p>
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
          <div id="submittedGrid">
            <table className="table-data w-full">
              <thead>
                <tr>
                  <th>Property Rental Address</th>
                  <th>Enquiry No.</th>
                  <th>Protection Available</th>
                  <th>Landlord Quote Sent</th>
                  <th>Protection Issued</th>
                  <th>Tenancy Term</th>
                  <th>Total Monthly Rental</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={7} className="text-center py-4">No records found. Submit a property enquiry to see results here.</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'pending' && (
          <div id="pendingGrid">
            <table className="table-data w-full">
              <thead>
                <tr>
                  <th>Property Rental Address</th>
                  <th>Tenancy Term</th>
                  <th>Total Monthly Rental</th>
                  <th>Edit</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={5} className="text-center py-4">No pending enquiries.</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
