import { Link } from 'react-router-dom'
import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function LettingAgentInfoPage() {
  const { data: dynamicContent } = usePageContent('letting-agent-information')

  const sidebarLinks = [
    { label: 'About Diligent', href: '/about-diligent' },
    { label: 'Example Tenant Referencing Reports', href: '/letting-agent-information' },
    { label: 'Agent Login', href: '/agent-login' },
    { label: 'Legal & Rent Protection Policy Information', href: '/legal-rent-protection-policy-information' },
    { label: 'Letting Agent Registration', href: '/letting-agent-registration' },
  ]

  return (
    <PageLayout
      title="Tenant Reference Check - Maximising & Protecting Your Business"
      bannerFallback="/images/banners/banner_letting_agents2.jpg"
      bannerImage={dynamicContent?.bannerImage}
      sidebarLinks={sidebarLinks}
      sidebarWidgets={dynamicContent?.sidebarContent}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <>
          <p className="mb-6 text-text-secondary">
            Diligent, the tenant reference check experts, only work for letting agents and have
            experienced personnel who have handled and analysed the results of over 1,000,000
            tenancy applications. Letting agents, landlords and tenants UK wide all benefit from the
            Diligent experience; a maximum approval rate is achieved, our referencing is fast and
            efficient, and we minimise the risk of a bad tenant experience. In addition, our reports
            are both narrative & easy to read and can therefore be forwarded to landlords if necessary.
          </p>

          <p className="mb-6 text-text-secondary">
            Once the property application has been approved, we don't stop there. We're available to
            help with the smooth running of the tenancy. We also provide as part of our referencing
            service{' '}
            <Link to="/legal-rent-protection-policy-information" className="text-primary-dark hover:text-accent">
              complimentary legal expenses
            </Link>{' '}
            protection, which letting agents may decide to utilise, depending upon the level of
            support offered to landlords. The legal protection can also be upgraded to include rent
            guarantee.
          </p>

          <p className="mb-8 text-text-secondary">
            We do not operate a two-tier system on company or foreign applications - if Diligent
            approve the application, rent and legal protection is made available as standard without
            any special terms being imposed. Diligent provide a full report on your prospective
            tenants & guarantors, including company and overseas applicants in an average of 36 hours.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Diligent Referencing</h4>
          <p className="mb-6 text-text-secondary">
            Our tenant reference check grading recommendations are not as a result of a point scored
            computer process. To grade correctly and achieve the best possible applicant to tenant
            conversion rate, other factors in addition to income have to be taken into account. With
            Diligent, you benefit from applications receiving experienced appropriate recommendations.
          </p>

          <p className="mb-6 text-text-secondary">
            Because of the flexibility built into our system, we are able to jointly assess
            applications. In cases where the property to be let involves more than one applicant,
            we look at the overall joint position and grade accordingly. Our grading therefore
            reflects the tenants' legal tenancy position of being jointly and severally responsible.
          </p>

          <p className="mb-8 text-text-secondary">
            With our vast experience in the tenancy world, we understand the methods used by less
            than honest individuals trying to gain tenancy. Our systems have been specifically
            designed to identify cases that fall into a high risk category so we can take the
            appropriate action. This helps us to protect you against fraudsters, individuals using
            false identities, and gangs running criminal activities.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Our Reports</h4>
          <p className="mb-4 text-text-secondary">
            Diligent provide three types of referencing reports:
          </p>
          <ul className="mb-6 list-inside list-disc space-y-1 text-text-secondary">
            <li>Basic report</li>
            <li>Credit Check Plus report</li>
            <li>Full Reference report</li>
          </ul>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Basic Report</h4>
          <p className="mb-6 text-text-secondary">
            Included in this report is a Financial Sanctions list check and an adverse Diligent
            database search. The Basic report is produced in cases where a Credit Check Plus report
            would have been produced if credit information was available.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Credit Check Plus Report</h4>
          <p className="mb-6 text-text-secondary">
            This report is issued where credit information is available. The report is produced as
            either the initial stage to a Full Reference or where the Credit Check Plus service has
            been requested. Included in the report are all the elements of Basic as well as the
            standard credit information.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Full Reference Report</h4>
          <p className="mb-8 text-text-secondary">
            Provides a full report of the verification and information obtained by Diligent regarding
            your applicant. The report also provides a recommendation and includes a snapshot of the
            various elements of Basic and Credit Check Plus. Should the application be unusually
            delayed, your agency is able to benefit from our interim report service. Please note it
            is only on Full Reference cases where rent and legal protection will be available.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Rent & Legal Protection</h4>
          <p className="mb-8 text-text-secondary">
            We understand how important it is to ensure that your landlord feels confident that their
            rented property is covered for unexpected events. This is why our referencing service can
            be configured to provide complimentary legal expenses protection. This facility will then
            allow you to offer your Landlords additional peace of mind as standard. You can of course
            upgrade to include rent protection for a very reasonable price. For more information on
            all of our protection products, please{' '}
            <Link to="/legal-rent-protection-policy-information" className="text-primary-dark hover:text-accent">
              click here
            </Link>.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Agent Login</h4>
          <p className="mb-8 text-text-secondary">
            Once registered with Diligent, letting agents are given a unique user name and password
            for use with the Agent Login. This protected area provides access to a range of
            additional services at no extra cost including: Enquiries, Agent document library, and
            Basic applicant search.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">How do I start?</h4>
          <p className="text-text-secondary">
            To enhance your business and give it the competitive edge, simply{' '}
            <Link to="/letting-agent-registration" className="text-primary-dark hover:text-accent">
              click here
            </Link>{' '}
            to register. You will then be able to start benefitting from the Diligent services immediately.
          </p>
        </>
      )}
    </PageLayout>
  )
}

