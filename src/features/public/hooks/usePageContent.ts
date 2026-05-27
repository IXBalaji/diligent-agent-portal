import { useQuery } from '@tanstack/react-query'
import type { PageContent } from '../../../shared/types/content'

async function fetchPageContent(slug: string): Promise<PageContent | null> {
  try {
    const response = await fetch(`/api/pages/${slug}`)
    if (!response.ok) throw new Error('Page not found')
    return response.json()
  } catch {
    return null
  }
}

export function usePageContent(slug: string) {
  return useQuery({
    queryKey: ['page', slug],
    queryFn: () => fetchPageContent(slug),
    staleTime: 10 * 60 * 1000,
  })
}

