import { PageLayout } from '../../../shared/components/layout/PageLayout'
import { usePageContent } from '../hooks/usePageContent'

export function PrivacyPolicyPage() {
  const { data: dynamicContent } = usePageContent('privacy-policy')

  return (
    <PageLayout
      title="Privacy Policy"
      bannerFallback="/images/banners/banner_policies.jpg"
      bannerImage={dynamicContent?.bannerImage}
    >
      {dynamicContent?.body ? (
        <div dangerouslySetInnerHTML={{ __html: dynamicContent.body }} />
      ) : (
        <div className="space-y-4 text-text-secondary">
          <p>
            This privacy policy sets out how Diligent Business Group Limited uses and protects any
            information that you give when you use this website or our services.
          </p>
          <p>
            Diligent Business Group Limited is committed to ensuring that your privacy is protected.
            Should we ask you to provide certain information by which you can be identified when using
            this website, then you can be assured that it will only be used in accordance with this
            privacy statement.
          </p>
          <p className="italic text-text-light">
            Full policy content is loaded dynamically from the CMS when available.
          </p>
        </div>
      )}
    </PageLayout>
  )
}

