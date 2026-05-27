import { Link } from 'react-router-dom'
import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function AboutPage() {
  const { data: dynamicContent } = usePageContent('about-diligent')

  const sidebarLinks = [
    { label: 'What Makes Us Different?', href: '/what-makes-us-different' },
    { label: 'Example Tenant Referencing Reports', href: '/letting-agent-information' },
    { label: 'Letting Agent Information', href: '/letting-agent-information' },
    { label: 'Contact Us', href: '/contact-us' },
  ]

  return (
    <PageLayout
      title="About Us"
      bannerFallback="/images/banners/banner_about_us.jpg"
      bannerImage={dynamicContent?.bannerImage}
      sidebarLinks={sidebarLinks}
      sidebarWidgets={dynamicContent?.sidebarContent}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <>
          <p className="mb-4 text-text-secondary">
            Benefitting from over 20 years of industry experience in tenant referencing,
            Diligent provide the UK's most comprehensive range of products and services to{' '}
            <Link to="/letting-agent-information" className="text-primary-dark hover:text-accent">
              letting agents
            </Link>{' '}
            across the UK.
          </p>

          <p className="mb-4 text-text-secondary">
            We recognise that there is a real need in the market to provide letting agents
            with genuine{' '}
            <Link to="/what-makes-us-different" className="text-primary-dark hover:text-accent">
              products and services
            </Link>{' '}
            that really work and help attract more business. At Diligent, we pride ourselves on
            making matters more personal, whilst being underpinned by exceptional customer service
            and of course, maximum tenant approvals achieved through common sense grading with
            minimal risk.
          </p>

          <p className="mb-4 text-text-secondary">
            Diligent founder and Managing Director, Graham Sandley, has been heavily involved with
            the lettings industry and his successful businesses have handled well over 1,000,000
            tenancy applications in the last 2 decades. Credited with introducing the concept of
            full tenant referencing to the UK market, Graham has a unique and in-depth understanding
            of{' '}
            <Link to="/letting-agent-information" className="text-primary-dark hover:text-accent">
              letting agent requirements
            </Link>{' '}
            and in turn the needs of landlords and tenants.
          </p>

          <p className="mb-4 text-text-secondary">
            The blueprint for the Diligent service was based upon feedback from letting agents and
            our deep knowledge of the industry. Following significant investment and development,
            our range of bespoke systems and services are now a reality and we can now provide you
            with a truly{' '}
            <Link to="/what-makes-us-different" className="text-primary-dark hover:text-accent">
              unique and comprehensive solution
            </Link>.
          </p>

          <p className="text-text-secondary">
            To find out more about our services and how we can help you and your organisation
            please{' '}
            <Link to="/letting-agent-information" className="text-primary-dark hover:text-accent">
              click here
            </Link>.
          </p>
        </>
      )}
    </PageLayout>
  )
}

