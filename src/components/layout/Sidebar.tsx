import { Link } from 'react-router-dom'
import type { SidebarWidget as SidebarWidgetType } from '../../types/content'

interface SidebarProps {
  widgets?: SidebarWidgetType[]
  links?: { label: string; href: string }[]
}

export function Sidebar({ widgets, links }: SidebarProps) {
  if (!widgets?.length && !links?.length) return null

  return (
    <aside>
      {/* Navigation Sidebar — matching v1 ul.sidebar_list */}
      {links && links.length > 0 && (
        <div className="sidebar_widget" id="sidebar_menu">
          <ul className="sidebar_list">
            {links.map((link) => (
              <li key={link.href}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Dynamic Widgets from CMS — form widget style (purple header) */}
      {widgets?.map((widget) => (
        <div key={widget.id} className="sidebar_widget">
          <div className="widget form no_image">
            {widget.title && (
              <h3 className="widget_title font-heading">{widget.title}</h3>
            )}
            <div className="widget_body">
              {widget.content && (
                <div dangerouslySetInnerHTML={{ __html: widget.content }} />
              )}
              {widget.links && (
                <nav>
                  {widget.links.map((link) => (
                    <p key={link.href}>
                      <Link to={link.href}>{link.label}</Link>
                    </p>
                  ))}
                </nav>
              )}
              {widget.ctaText && widget.ctaHref && (
                <p>
                  <Link to={widget.ctaHref} className="button">
                    {widget.ctaText}
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </aside>
  )
}
