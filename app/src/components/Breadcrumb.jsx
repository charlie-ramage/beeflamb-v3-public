import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

/**
 * Breadcrumb — contextual navigation breadcrumb bar.
 *
 * Props:
 *   items — array of { label, to? } objects. Last item has no link.
 */
export default function Breadcrumb({ items = [] }) {
  return (
    <div className="bg-white border-b" style={{ borderColor: 'var(--cream-400)' }}>
      <div className="max-w-6xl mx-auto px-4 py-3">
        <nav
          className="flex items-center gap-1.5 text-sm"
          aria-label="Breadcrumb"
        >
          {items.map((item, i) => {
            const isLast = i === items.length - 1
            return (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight
                    className="w-3.5 h-3.5"
                    style={{ color: 'var(--text-faint)' }}
                    aria-hidden="true"
                  />
                )}
                {isLast || !item.to ? (
                  <span
                    style={{ color: 'var(--text-primary)' }}
                    className="font-medium"
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.to}
                    className="hover:text-[var(--brand-700)] transition-colors duration-150"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.label}
                  </Link>
                )}
              </span>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
