import type { ReactNode } from 'react'
import { PageBanner } from './PageBanner'
import { Sidebar } from './Sidebar'
import type { BannerImage, SidebarWidget } from '../../types/content'

interface PageLayoutProps {
  title: string
  bannerImage?: BannerImage
  bannerFallback?: string
  sidebarLinks?: { label: string; href: string }[]
  sidebarWidgets?: SidebarWidget[]
  children: ReactNode
}

export function PageLayout({
  title,
  bannerImage,
  bannerFallback,
  sidebarLinks,
  sidebarWidgets,
  children,
}: PageLayoutProps) {
  const hasSidebar = (sidebarLinks && sidebarLinks.length > 0) || (sidebarWidgets && sidebarWidgets.length > 0)

  return (
    <article>
      <PageBanner image={bannerImage} fallbackSrc={bannerFallback} />

      <div id="main-content" className="px-[15px]">
        <div className={hasSidebar ? 'flex flex-col gap-0 md:flex-row' : ''}>
          {/* Main Content — #article_content */}
          <div id="article_content" className={hasSidebar ? 'flex-1 md:w-7/12 md:pr-5' : 'w-full pt-5'}>
            {hasSidebar && <div className="border-right md:pr-5">
              <h1 className="title font-heading">{title}</h1>
              <div>{children}</div>
            </div>}
            {!hasSidebar && <>
              <h1 className="title font-heading">{title}</h1>
              <div>{children}</div>
            </>}
          </div>

          {/* Sidebar — #sidebar */}
          {hasSidebar && (
            <div id="sidebar" className="md:w-5/12 md:pl-5">
              <Sidebar widgets={sidebarWidgets} links={sidebarLinks} />
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
