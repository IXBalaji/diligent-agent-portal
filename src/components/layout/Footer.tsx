import { Link } from 'react-router-dom'
import { useSiteSettings } from '../../hooks/useSiteSettings'

export function Footer() {
  const { settings } = useSiteSettings()

  const footerLinks = [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Cookie Policy', href: '/cookies-policy' },
    { label: 'Terms & Conditions', href: '/terms-conditions' },
    { label: 'Site map', href: '/site-map' },
    { label: 'Blog', href: '/blog' },
    { label: 'Complaints Policy', href: '/complaints' },
  ]

  return (
    <footer className="footer_wrapper overflow-hidden">
      <div className="mx-auto max-w-[960px] px-4">
        {/* Footer Links + Copyright — matching v1 layout */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {/* Footer Links - inline list */}
          <ul className="footer_links list_inline flex flex-wrap py-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          {/* Copyright */}
          <p className="copyright_slug">
            {settings.copyrightText || '© Diligent 2026'}
          </p>
        </div>

        {/* Footer Info Text — #deligent_info */}
        <div id="deligent_info" className="pb-5">
          <small>
            {settings.footerText || `Copyright Diligent - all rights reserved. Diligent is a trading name of Diligent Business Group Limited. Registered in England and Wales. Co. no. 8467415. Registered Office: Sopers House, Sopers Road, Cuffley EN6 4RY. Telephone calls may be recorded for security purposes and monitored under our quality control procedures. Authorised and regulated by the Financial Conduct Authority under registration number 738517. Registered for data protection with the Information Commissioner's Office.`}
          </small>
        </div>
      </div>
    </footer>
  )
}
