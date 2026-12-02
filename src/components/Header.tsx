import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { getNavPages } from '../lib/pages'
import { settings } from '../lib/settings'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navPages = getNavPages()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const media = window.matchMedia('(min-width: 48rem)')
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', onBreakpoint)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', onBreakpoint)
    }
  }, [menuOpen])

  return (
    <header className={`site-header${menuOpen ? ' is-menu-open' : ''}`}>
      <div className="site-header__inner">
        <NavLink to="/" className="site-header__brand" end>
          {settings.brandLabel}
          {settings.brandTagline
            ? ` ${settings.brandDivider.trim() || '|'} ${settings.brandTagline}`
            : null}
        </NavLink>
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-header-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="site-header__toggle-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <nav
          id="site-header-nav"
          className="site-header__nav"
          aria-label="Primary"
        >
          <ul>
            {navPages.map((page) => {
              const to = page.slug === 'home' ? '/' : `/${page.slug}`
              return (
                <li key={page.slug}>
                  <NavLink
                    to={to}
                    end={page.slug === 'home'}
                    className={({ isActive }) =>
                      isActive ? 'is-active' : undefined
                    }
                  >
                    {page.title}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
