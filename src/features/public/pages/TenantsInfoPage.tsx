import { Link } from 'react-router-dom'
import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function TenantsInfoPage() {
  const { data: dynamicContent } = usePageContent('tenants-information')

  const sidebarLinks = [
    { label: 'About Diligent', href: '/about-diligent' },
    { label: 'Application Tracker', href: '/application-tracker' },
    { label: 'What Makes Us Different?', href: '/what-makes-us-different' },
  ]

  return (
    <PageLayout
      title="A Tenant's Guide to Diligent"
      bannerFallback="/images/banners/banner_moving.jpg"
      bannerImage={dynamicContent?.bannerImage}
      sidebarLinks={sidebarLinks}
      sidebarWidgets={dynamicContent?.sidebarContent}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <>
          <p className="mb-6 text-text-secondary">
            Letting agents that use Diligent tenant credit checks in London and across the UK, have
            one thing in common; they demand and supply the highest standards in the industry. By
            ensuring that you use a Diligent agent, you are able to benefit from a professional
            service from both the letting agent and Diligent.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Your application</h4>
          <p className="mb-6 text-text-secondary">
            Diligent will normally process your application within an average of 2 working days.
            There are some things you can do to cut out any unnecessary delay; if your application
            form is paper-based, please ensure the form is completed in full and in a dark colour.
            Any additional information supplied in supporting applications is always welcome.
          </p>
          <p className="mb-8 text-text-secondary">
            To help with the turnaround of applications, Diligent occasionally need to contact
            prospective tenants for clarification regarding details on their application.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Application Tracker</h4>
          <p className="mb-6 text-text-secondary">
            The progress of your application can be viewed on-line with our Application Tracker
            service. Simply{' '}
            <Link to="/application-tracker" className="text-primary-dark hover:text-accent">
              click here
            </Link>{' '}
            and follow the online instructions. Should you be unable to use the service, please
            contact your letting agent with your query.
          </p>

          <p className="text-text-secondary">
            Diligent offer nationwide tenant credit checks including in Barking, Dagenham, Barnet,
            Bexley, Brent, Bromley, Camden, Westminster, Croydon, Ealing, Enfield, Greenwich,
            Hackney, Hammersmith, Fulham, Haringey, Harrow, Havering, Hillingdon, Hounslow,
            Islington, Kensington, Chelsea, Kingston-Upon-Thames, Lambeth, Lewisham, Merton, Newham,
            Richmond-Upon-Thames, Southwark, Sutton, Tower Hamlets, Waltham Forest and Wandsworth.
          </p>
        </>
      )}
    </PageLayout>
  )
}

