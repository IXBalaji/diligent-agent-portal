import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function ComplaintsPage() {
  const { data: dynamicContent } = usePageContent('complaints')

  return (
    <PageLayout
      title="Complaints Policy"
      bannerFallback="/images/banners/banner_policies.jpg"
      bannerImage={dynamicContent?.bannerImage}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <div className="space-y-4 text-text-secondary">
          <p>
            Diligent is committed to providing a high standard of service. If you feel that we have
            not met your expectations, we would like to hear from you so that we can put things right.
          </p>
          <p className="italic text-text-light">
            Full complaints policy content is loaded dynamically from the CMS when available.
          </p>
        </div>
      )}
    </PageLayout>
  )
}

