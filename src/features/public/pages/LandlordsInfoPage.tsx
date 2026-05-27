import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function LandlordsInfoPage() {
  const { data: dynamicContent } = usePageContent('landlords-information')

  const sidebarLinks = [
    { label: 'About Diligent', href: '/about-diligent' },
    { label: 'What Makes Us Different?', href: '/what-makes-us-different' },
  ]

  return (
    <PageLayout
      title="A Landlord's Guide to Diligent"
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
            Letting agents that use Diligent have one thing in common; they demand and supply the
            highest standards in the industry. By ensuring that you use a Diligent agent for your
            tenant credit check, you are able to benefit from a combined professional service.
          </p>

          <p className="mb-4 text-text-secondary">
            We provide an independent opinion as to the suitability of your prospective tenant. We
            cannot be influenced either:
          </p>

          <ul className="mb-6 list-inside list-disc space-y-2 text-text-secondary">
            <li>
              <strong>financially:</strong> as we operate on a flat fee basis per application. We do
              not increase our charges in line with the rental payable.
            </li>
            <li>
              <strong>personally:</strong> as we do not meet applicants face to face.
            </li>
          </ul>

          <p className="mb-6 text-text-secondary">
            We understand how important it is to get the referencing right and to avoid the pitfalls
            of a bad tenant experience. With our vast experience, we are able to quickly supply the
            right recommendations on the applicants for your property.
          </p>

          <p className="text-text-secondary">
            We provide tenant credit checks for landlords in all parts of the UK including in London
            and the South East such as Hackney, Haringey, Westminster, Kensington, Chelsea, Lewisham,
            Fulham and Kingston-Upon-Thames.
          </p>
        </>
      )}
    </PageLayout>
  )
}

