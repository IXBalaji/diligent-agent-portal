import { Link } from 'react-router-dom'
import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function WhatMakesUsDifferentPage() {
  const { data: dynamicContent } = usePageContent('what-makes-us-different')

  const sidebarLinks = [
    { label: 'About Diligent', href: '/about-diligent' },
    { label: 'Example Tenant Referencing Reports', href: '/letting-agent-information' },
    { label: 'Letting Agent Information', href: '/letting-agent-information' },
    { label: 'Letting Agent Registration', href: '/letting-agent-registration' },
    { label: 'Contact Us', href: '/contact-us' },
  ]

  return (
    <PageLayout
      title="What Makes Us Different?"
      bannerFallback="/images/banners/banner_why_diligent.jpg"
      bannerImage={dynamicContent?.bannerImage}
      sidebarLinks={sidebarLinks}
      sidebarWidgets={dynamicContent?.sidebarContent}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <>
          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Common sense grading</h4>
          <p className="mb-6 text-text-secondary">
            Our grading recommendations are not based upon a formulaic point scored computer process;
            whilst these are easy to create, they are often inaccurate, incomplete, only cover UK
            based individuals, miss vital information, and do not allow for applications to be jointly
            assessed.
          </p>
          <p className="mb-8 text-text-secondary">
            With Diligent we differ from other tenant referencing companies as you benefit from your
            applications receiving the personal touch. Where the property to let involves more than
            one prospective tenant, we jointly assess the application and grade accordingly. If
            necessary, we are also able to check and approve foreign cases, including overseas
            guarantors supplied in support of student applications etc.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Protecting your business</h4>
          <p className="mb-6 text-text-secondary">
            With our vast experience in the{' '}
            <Link to="/about-diligent" className="text-primary-dark hover:text-accent">
              tenancy world
            </Link>,
            we understand the methods used by less than honest individuals trying to gain tenancy.
            Our systems have been designed to identify cases that fall into a potentially high risk
            category so we can quickly take the appropriate referencing action. This helps us identify
            and protect you against fraudsters, individuals using false information, and criminal
            activities taking place at your property.
          </p>
          <p className="mb-8 text-text-secondary">
            Once the property application has been approved, we don't stop there. We're available to
            help with the smooth running of the tenancy and can also provide, as part of our
            referencing service, complimentary legal expenses protection. This can be upgraded to
            include rent guarantee.
          </p>
          <p className="mb-8 text-text-secondary">
            We do not operate a two-tier system on company or foreign applications - if Diligent
            approve the application, our legal and rent protection policies are available without any
            special terms being imposed.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Clear and concise reports</h4>
          <p className="mb-8 text-text-secondary">
            The reports we produce have been designed to be narrative and easy to read. Because of
            this, your company is able to forward reports to landlords, confident in the knowledge
            the information contained within the report will be understood and well received.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">An agent-only service</h4>
          <p className="mb-8 text-text-secondary">
            As a{' '}
            <Link to="/about-diligent" className="text-primary-dark hover:text-accent">
              tenant referencing company
            </Link>,
            our service across the UK, London and the South East, has been designed exclusively for
            your use and we do not operate as letting agents. You can therefore rest assured that by
            using Diligent, your business is secure.
          </p>

          <h4 className="mb-3 font-heading text-lg font-bold text-primary-dark">Great value</h4>
          <p className="mb-6 text-text-secondary">
            We think you will be pleasantly surprised with our pricing structure. In addition to
            offering great value, our referencing rates are fixed, with no additional charges being
            imposed for the referencing of overseas applications, company applications, or for cases
            where fast-track action is required.
          </p>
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

