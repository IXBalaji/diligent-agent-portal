import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { useNavigation } from '../../hooks/useNavigation'

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { navItems } = useNavigation()

  return (
    <nav className="mt-2.5">
      {/* Desktop Navigation — dark gradient bar matching v1 #main_nav */}
      <div className="hidden rounded-t-[12px] bg-gradient-to-r from-[#000000] to-[#4d4d4d] lg:block">
        <ul className="flex flex-wrap items-center">
          {navItems.map((item, index) => (
            <li
              key={item.id}
              className={cn(
                'border-r border-[#eeeeee]',
                index === 0 && 'rounded-tl-[10px]',
                index === navItems.length - 1 && 'border-r-0',
                pathname === item.href && 'bg-[#E61676]'
              )}
            >
              <Link
                to={item.href}
                className={cn(
                  'block px-[11px] py-[6px] text-[0.875rem] leading-[15px] text-white no-underline hover:text-[#6A318E]',
                  pathname === item.href && 'text-white'
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Toggle — centered purple button matching v1 */}
      <div className="lg:hidden">
        <div className="py-3 text-center">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mb-5 inline-block rounded-[5px] bg-[#855cad] px-7 py-[14px] text-[13px] text-white"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            Menu
          </button>
        </div>

        {/* Mobile Menu — matching v1 #main_nav stacked vertical */}
        {mobileOpen && (
          <div className="px-[15px]">
            <ul className="rounded-t-[12px] bg-gradient-to-r from-[#000000] to-[#4d4d4d]">
              {navItems.map((item, index) => (
                <li
                  key={item.id}
                  className={cn(
                    'rounded-[10px]',
                    index !== navItems.length - 1 && 'border-b border-white',
                    pathname === item.href && 'bg-[#E61676]'
                  )}
                >
                  <Link
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-[16px] text-white no-underline hover:text-[#6A318E]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}
