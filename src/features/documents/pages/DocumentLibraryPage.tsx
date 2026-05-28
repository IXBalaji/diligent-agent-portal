export function DocumentLibraryPage() {
  return (
    <div className="px-[15px] py-4">
      <ul className="crumbs">
        <li><a href="/insight-home">Home</a></li>
        <li>Agent Document Library</li>
      </ul>

      <h2 className="title font-heading">Your Documents</h2>

      <div className="help-info">
        <p>Please click 'Go' to download the document you require.</p>
      </div>

      <div className="mt-4" id="AgentDocLib">
        <table className="table-data w-full" id="your_documents_table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Download</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><a href="#">Individual Application Form</a></td>
              <td><button className="insight_btn insight_purple">Go</button></td>
            </tr>
            <tr>
              <td><a href="#">Company Application Form</a></td>
              <td><button className="insight_btn insight_purple">Go</button></td>
            </tr>
            <tr>
              <td><a href="#">Guide to Application Help Sheet</a></td>
              <td><button className="insight_btn insight_purple">Go</button></td>
            </tr>
            <tr>
              <td><a href="#">Rent &amp; Legal Protection T&amp;C</a></td>
              <td><button className="insight_btn insight_purple">Go</button></td>
            </tr>
            <tr>
              <td><a href="#">Privacy Policy</a></td>
              <td><button className="insight_btn insight_purple">Go</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
