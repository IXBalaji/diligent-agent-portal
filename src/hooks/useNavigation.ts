import { useQuery } from '@tanstack/react-query'
import type { NavigationItem } from '../types/content'

// Default navigation matching the live site's exact 8 menu items
const defaultNavItems: NavigationItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About Us', href: '/about-diligent' },
  { id: 'what-different', label: 'What Makes Us Different?', href: '/what-makes-us-different' },
  { id: 'letting-agents', label: 'Letting Agents', href: '/letting-agent-information' },
  { id: 'tracker', label: 'Application Tracker', href: '/application-tracker' },
  { id: 'protection', label: 'Rent & Legal Protection', href: '/legal-rent-protection-policy-information' },
  { id: 'agent-login', label: 'Agent Login', href: '/agent-login' },
  { id: 'contact', label: 'Contact', href: '/contact-us' },
]

async function fetchNavigation(): Promise<NavigationItem[]> {
  try {
    const response = await fetch('/api/navigation')
    if (!response.ok) throw new Error('Failed to fetch navigation')
    return response.json()
  } catch {
    return defaultNavItems
  }
}

export function useNavigation() {
  const { data } = useQuery({
    queryKey: ['navigation'],
    queryFn: fetchNavigation,
    staleTime: 30 * 60 * 1000,
    initialData: defaultNavItems,
  })

  return { navItems: data }
}
