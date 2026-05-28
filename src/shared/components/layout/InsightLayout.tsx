import { Outlet, useLocation, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'

export function InsightLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Header area */}
      <div className="mx-auto max-w-[960px] bg-white">
        <Header />
      </div>
      {/* Content area with nav at top */}
      <div className="mx-auto max-w-[960px] bg-white shadow-[0_0_12px_0_rgb(153,153,153)]">
        {/* Insight Navigation - dark bar with Log Out */}
        <nav id="main_nav_insight">
          <ul>
            <li><Link to="/agent-login">Log Out</Link></li>
          </ul>
        </nav>
        <main>
          <Outlet />
        </main>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  )
}
