// Types for dynamic content loaded from CMS/API
export interface SiteSettings {
  logoUrl: string
  companyName: string
  copyrightText: string
  footerText: string
  socialLinks: SocialLinks
  contactInfo: ContactInfo
}

export interface SocialLinks {
  twitter?: string
  facebook?: string
  linkedin?: string
  googlePlus?: string
}

export interface ContactInfo {
  phone?: string
  email?: string
  address?: string
}

export interface NavigationItem {
  id: string
  label: string
  href: string
  children?: NavigationItem[]
}

export interface BannerImage {
  url: string
  alt: string
  title?: string
}

export interface PageContent {
  id: string
  slug: string
  title: string
  bannerImage?: BannerImage
  body: string
  sidebarContent?: SidebarWidget[]
  metaTitle?: string
  metaDescription?: string
}

export interface SidebarWidget {
  id: string
  type: 'links' | 'content' | 'cta'
  title?: string
  content?: string
  links?: { label: string; href: string }[]
  ctaText?: string
  ctaHref?: string
}

export interface HomePageData {
  heroSlides: HeroSlide[]
  sections: HomeSection[]
}

export interface HeroSlide {
  id: string
  imageUrl: string
  title?: string
  linkUrl?: string
}

export interface HomeSection {
  id: string
  title: string
  description: string
  linkText?: string
  linkUrl?: string
  imageUrl?: string
  variant: 'card' | 'feature' | 'cta'
}
