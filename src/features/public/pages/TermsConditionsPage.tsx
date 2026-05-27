import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function TermsConditionsPage() {
  const { data: dynamicContent } = usePageContent('terms-conditions')

  return (
    <PageLayout
      title="Terms & Conditions"
      bannerFallback="/images/banners/banner_policies.jpg"
      bannerImage={dynamicContent?.bannerImage}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <div className="space-y-4 text-text-secondary">
          <p>
            These terms and conditions govern your use of the Diligent website and services. By
            accessing this website, you agree to be bound by these terms.
          </p>
          <p className="italic text-text-light">
            Full terms and conditions content is loaded dynamically from the CMS when available.
          </p>
        </div>
      )}
    </PageLayout>
  )
}

