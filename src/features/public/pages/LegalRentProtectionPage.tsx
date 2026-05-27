import { Link } from 'react-router-dom'
import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function LegalRentProtectionPage() {
  const { data: dynamicContent } = usePageContent('legal-rent-protection-policy-information')

  const sidebarLinks = [
    { label: 'About Diligent', href: '/about-diligent' },
    { label: 'Letting Agent Information', href: '/letting-agent-information' },
    { label: 'Letting Agent Registration', href: '/letting-agent-registration' },
    { label: 'Contact Us', href: '/contact-us' },
  ]

  return (
    <PageLayout
      title="Legal & Rent Protection Policy Information"
      bannerFallback="/images/banners/banner_diligent_protection.jpg"
      bannerImage={dynamicContent?.bannerImage}
      sidebarLinks={sidebarLinks}
      sidebarWidgets={dynamicContent?.sidebarContent}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <>
          <p className="mb-6 text-text-secondary">
            Diligent understand how important it is to ensure that your landlord feels confident that
            their rented property is covered for unexpected events. This is why our referencing
            service can be configured to provide complimentary legal expenses protection.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">
            Complimentary Legal Expenses Protection
          </h4>
          <p className="mb-6 text-text-secondary">
            This facility allows you to offer your Landlords additional peace of mind as standard.
            The legal expenses cover provides protection against the costs of evicting a tenant and
            is available on all Full Reference cases approved by Diligent.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">
            Rent Protection
          </h4>
          <p className="mb-6 text-text-secondary">
            You can upgrade to include rent protection for a very reasonable price. The rent
            protection policy provides cover against loss of rent in the event that your tenant
            defaults on their rental payments.
          </p>

          <p className="text-text-secondary">
            For more information about our protection products and to discuss how they can benefit
            your agency, please{' '}
            <Link to="/contact-us" className="text-primary-dark hover:text-accent">
              contact us
            </Link>{' '}
            or speak to your Diligent account manager.
          </p>
        </>
      )}
    </PageLayout>
  )
}

