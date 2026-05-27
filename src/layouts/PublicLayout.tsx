import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Header } from '../components/layout/Header'
import { Navigation } from '../components/layout/Navigation'
import { Footer } from '../components/layout/Footer'

export function PublicLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Header area - no shadow, white background */}
      <div className="mx-auto max-w-[960px] bg-white">
        <Header />
        <Navigation />
      </div>
      {/* Content area - shadow container matching v1 .shadow_sides */}
      <div className="mx-auto max-w-[960px] bg-white shadow-[0_0_12px_0_rgb(153,153,153)]">
        <main>
          <Outlet />
        </main>
      </div>
      {/* Footer - full width outside the 960px container */}
      <Footer />
    </div>
  )
}
