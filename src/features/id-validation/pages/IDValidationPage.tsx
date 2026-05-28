export function IDValidationPage() {
  return (
    <div className="px-[15px] py-4">
      <ul className="crumbs">
        <li><a href="/insight-home">Home</a></li>
        <li>I.D. Validation</li>
      </ul>

      <h2 className="title font-heading">I.D. Validation</h2>

      <div className="mt-4">
        <p>Use this service to validate identification documents for your applicants.</p>
        <p className="mt-2">Select an applicant below to begin I.D. validation:</p>
      </div>

      <div className="mt-4">
        <table className="table-data w-full">
          <thead>
            <tr>
              <th>Applicant Name</th>
              <th>Property</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} className="text-center py-4">No applicants requiring I.D. validation.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
