// API configuration for dynamic content loading
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export interface ApiConfig {
  baseUrl: string
  timeout: number
}

export const apiConfig: ApiConfig = {
  baseUrl: API_BASE_URL,
  timeout: 30000,
}

export async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${apiConfig.baseUrl}${endpoint}`
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}
