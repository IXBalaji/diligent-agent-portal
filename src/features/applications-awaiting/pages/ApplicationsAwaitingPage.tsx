export function ApplicationsAwaitingPage() {
  return (
    <div className="px-[15px] py-4">
      <ul className="crumbs">
        <li><a href="/insight-home">Home</a></li>
        <li>Applications Awaiting Submission</li>
      </ul>

      <div id="awaiting_sub_table">
        <p className="py-4 text-center">No applications awaiting submission.</p>
      </div>
    </div>
  )
}
