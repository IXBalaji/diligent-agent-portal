import { createContext, useContext, useState, type ReactNode } from 'react'

interface AuthState {
  isAuthenticated: boolean
  agent: { id: string; name: string; cmsCode: string } | null
}

interface AuthContextType extends AuthState {
  login: (credentials: { username: string; password: string }) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    agent: null,
  })

  const login = async (_credentials: { username: string; password: string }) => {
    // TODO: Implement JWT auth with .NET 8 API
    setState({ isAuthenticated: true, agent: { id: '1', name: 'Agent', cmsCode: '' } })
  }

  const logout = () => {
    setState({ isAuthenticated: false, agent: null })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
