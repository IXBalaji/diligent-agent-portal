import { useQuery } from '@tanstack/react-query'
import type { HomePageData } from '../../../shared/types/content'

const defaultHomeData: HomePageData = {
  heroSlides: [
    { id: '1', imageUrl: '/images/banners/banner_the_diligent_approach.jpg', linkUrl: '/what-makes-us-different' },
    { id: '2', imageUrl: '/images/banners/banner_policies.jpg', linkUrl: '/legal-rent-protection-policy-information' },
    { id: '3', imageUrl: '/images/banners/banner_diligent_protection.jpg', linkUrl: '/landlords-information' },
    { id: '4', imageUrl: '/images/banners/banner_moving.jpg', linkUrl: '/tenants-information' },
  ],
  sections: [],
}

async function fetchHomePageData(): Promise<HomePageData> {
  try {
    const response = await fetch('/api/pages/home')
    if (!response.ok) throw new Error('Failed to load home data')
    return response.json()
  } catch {
    return defaultHomeData
  }
}

export function useHomePageData() {
  return useQuery({
    queryKey: ['homePage'],
    queryFn: fetchHomePageData,
    staleTime: 10 * 60 * 1000,
    initialData: defaultHomeData,
  })
}

