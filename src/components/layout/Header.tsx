import { Link } from 'react-router-dom'
import { useSiteSettings } from '../../hooks/useSiteSettings'

export function Header() {
  const { settings } = useSiteSettings()

  return (
    <header className="px-4 pt-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src={settings.logoUrl || '/images/Diligent_logo.png'}
            alt={settings.companyName || 'The Diligent Approach'}
            className="h-auto w-auto max-w-[310px]"
          />
        </Link>

        {/* Social Links - inline list */}
        <ul className="flex items-center gap-2">
          {settings.socialLinks.twitter && (
            <li>
              <a
                href={settings.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Twitter"
              >
                <img src="/images/social/social_twitter.png" alt="Follow us on Twitter." className="h-[34px] w-[34px]" />
              </a>
            </li>
          )}
          {settings.socialLinks.facebook && (
            <li>
              <a
                href={settings.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Like us on Facebook"
              >
                <img src="/images/social/social_facebook.png" alt="Like us on Facebook." className="h-[34px] w-[34px]" />
              </a>
            </li>
          )}
          {settings.socialLinks.linkedin && (
            <li>
              <a
                href={settings.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on LinkedIn"
              >
                <img src="/images/social/social_linkedin.png" alt="Follow us on Linked In." className="h-[34px] w-[34px]" />
              </a>
            </li>
          )}
          {settings.socialLinks.googlePlus && (
            <li>
              <a
                href={settings.socialLinks.googlePlus}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Add us on Google Plus"
              >
                <img src="/images/social/social_gplus.png" alt="Add us on Google Plus." className="h-[34px] w-[34px]" />
              </a>
            </li>
          )}
        </ul>
      </div>
    </header>
  )
}
