import { Link } from 'react-router-dom'

const menuItems = [
  {
    label: 'Property Application Search',
    href: '/insight-property-search',
    icon: '/images/insight/home-btn-property-application-search.png',
  },
  {
    label: 'New Property Enquiry',
    href: '/insight-new-property-enquiry',
    icon: '/images/insight/home-btn-new-prop-enq.png',
  },
  {
    label: 'Add a Tenant/Guarantor to an existing Property Enquiry',
    href: '/add-applicant-property-enquiry',
    icon: '/images/insight/home-btn-add-app-prop-enq.png',
  },
  {
    label: 'Applications Awaiting Submission',
    href: '/insight-application-awaiting-submission',
    icon: '/images/insight/home-btn-app-waiting-sub.png',
    alert: true,
  },
  {
    label: 'Free Basic Check',
    href: '/insight-free-basic-check',
    icon: '/images/insight/home-btn-free-basic-check.png',
  },
  {
    label: 'Add Documentation to Applicants',
    href: '/add-documentation-to-applicants',
    icon: '/images/insight/home-btn-add-docs-appl.png',
  },
  {
    label: 'Bank Account Validation',
    href: 'http://www.postcodeanywhere.co.uk/demos/bank-validator/',
    icon: '/images/insight/home-btn-bank-val.png',
    external: true,
  },
  {
    label: 'I.D. Validation',
    href: '/i-d-validation',
    icon: '/images/insight/home-btn-ld-val.png',
  },
  {
    label: 'Agent Document Library',
    href: '/insight-document-library-new',
    icon: '/images/insight/home-btn-agent-doc-lib.png',
  },
]

export function InsightHomePage() {
  // TODO: Replace with actual user data from auth context
  const companyName = 'Sagar Lettings Co. Ltd.'
  const awaitingCount = 6

  return (
    <>
      <div className="px-[15px]">
        <h2>Available options for <span>{companyName}</span></h2>
      </div>
      <div className="grid grid-cols-2 gap-0 px-[15px] text-center md:grid-cols-3">
        {menuItems.map((item) => {
          const isAlert = item.alert
          const displayLabel = isAlert && awaitingCount > 0
            ? `${item.label} (${awaitingCount})`
            : item.label
          const className = `insight-home-button${isAlert ? ' alert' : ''}`

          if (item.external) {
            return (
              <div key={item.href} className="px-[15px]">
                <a href={item.href} className={className} target="_blank" rel="noopener noreferrer">
                  <img src={item.icon} alt={item.label} />
                  <span>{displayLabel}</span>
                </a>
              </div>
            )
          }

          return (
            <div key={item.href} className="px-[15px]">
              <Link to={item.href} className={className}>
                <img src={item.icon} alt={item.label} />
                <span>{displayLabel}</span>
              </Link>
            </div>
          )
        })}
      </div>
    </>
  )
}
