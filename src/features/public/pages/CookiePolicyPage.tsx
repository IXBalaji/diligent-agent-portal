import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function CookiePolicyPage() {
  const { data: dynamicContent } = usePageContent('cookies-policy')

  return (
    <PageLayout
      title="Cookie Policy"
      bannerFallback="/images/banners/banner_policies.jpg"
      bannerImage={dynamicContent?.bannerImage}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <div className="space-y-4 text-text-secondary">
          <p>
            This website uses cookies to ensure you get the best experience. A cookie is a small
            file which is placed on your computer's hard drive. The cookie helps analyse web traffic
            and lets you know when you visit a particular site.
          </p>
          <p className="italic text-text-light">
            Full cookie policy content is loaded dynamically from the CMS when available.
          </p>
        </div>
      )}
    </PageLayout>
  )
}

