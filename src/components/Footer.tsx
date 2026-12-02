import { Link } from 'react-router-dom'
import { settings } from '../lib/settings'
import './Footer.css'

function isInternalHref(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//')
}

export default function Footer() {
  const { footer, registrationLabel } = settings
  const year = new Date().getFullYear()
  const links = footer.links.filter(
    (link) => link.label.trim() && link.href.trim(),
  )

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__col site-footer__col--start">
          <p className="site-footer__copy">
            © {year} {footer.copyrightName}. All rights reserved.
          </p>
          {footer.email ? (
            <a className="site-footer__email" href={`mailto:${footer.email}`}>
              {footer.email}
            </a>
          ) : null}
          {footer.registration.trim() ? (
            <p className="site-footer__bacp">
              {registrationLabel}: {footer.registration}
            </p>
          ) : null}
        </div>

        <div className="site-footer__col site-footer__col--center" />

        <div className="site-footer__col site-footer__col--end">
          {links.map((link) =>
            isInternalHref(link.href) ? (
              <Link
                key={`${link.label}-${link.href}`}
                className="site-footer__link"
                to={link.href}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={`${link.label}-${link.href}`}
                className="site-footer__link"
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  link.href.startsWith('http')
                    ? 'noopener noreferrer'
                    : undefined
                }
              >
                {link.label}
              </a>
            ),
          )}
          {footer.showCredit && footer.creditLabel.trim() ? (
            <span className="site-footer__credit">
              {footer.creditPrefix.trim()
                ? `${footer.creditPrefix.trim()} `
                : null}
              {footer.creditHref.trim() ? (
                <a
                  className="site-footer__credit-link"
                  href={footer.creditHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {footer.creditLabel}
                </a>
              ) : (
                footer.creditLabel
              )}
            </span>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
