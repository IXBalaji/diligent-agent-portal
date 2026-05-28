export function AddDocumentationPage() {
  return (
    <div className="px-[15px] py-4">
      <ul className="crumbs">
        <li><a href="/insight-home">Home</a></li>
        <li>Add Documentation to Applicants</li>
      </ul>

      <h2 className="title font-heading">Add Documentation to Applicants</h2>

      <div className="help-info">
        <p>Use this page to upload supporting documentation for your applicants.</p>
      </div>

      <div className="mt-4">
        <table className="table-data w-full">
          <thead>
            <tr>
              <th>Applicant Name</th>
              <th>Property</th>
              <th>Type</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} className="text-center py-4">No applicants found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
