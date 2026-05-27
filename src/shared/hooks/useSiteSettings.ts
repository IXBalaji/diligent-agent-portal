import { useQuery } from '@tanstack/react-query'
import type { SiteSettings } from '../types/content'

// Default settings - these come from CMS/API in production
const defaultSettings: SiteSettings = {
  logoUrl: '/images/Diligent_logo.png',
  companyName: 'The Diligent Approach',
  copyrightText: '© Diligent 2026',
  footerText: `Copyright Diligent - all rights reserved. Diligent is a trading name of Diligent Business Group Limited. Registered in England and Wales. Co. no. 8467415. Registered Office: Sopers House, Sopers Road, Cuffley EN6 4RY. Telephone calls may be recorded for security purposes and monitored under our quality control procedures. Authorised and regulated by the Financial Conduct Authority under registration number 738517. Registered for data protection with the Information Commissioner's Office.`,
  socialLinks: {
    twitter: 'https://twitter.com/_Diligentuk',
    facebook: 'https://www.facebook.com/pages/Diligent-Services/936263159725615',
    linkedin: 'https://www.linkedin.com/profile/view?id=374686399&trk=nav_responsive_tab_profile',
    googlePlus: 'https://plus.google.com/u/0/',
  },
  contactInfo: {
    address: 'Sopers House, Sopers Road, Cuffley EN6 4RY',
  },
}

async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const response = await fetch('/api/settings')
    if (!response.ok) throw new Error('Failed to fetch settings')
    return response.json()
  } catch {
    // Fallback to defaults when API is unavailable
    return defaultSettings
  }
}

export function useSiteSettings() {
  const { data } = useQuery({
    queryKey: ['siteSettings'],
    queryFn: fetchSiteSettings,
    staleTime: 30 * 60 * 1000, // Cache for 30 minutes
    initialData: defaultSettings,
  })

  return { settings: data }
}
