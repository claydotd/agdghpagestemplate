import { parse } from 'yaml'
import settingsRaw from '../content/settings.yml?raw'

export type FooterLink = {
  label: string
  href: string
}

export type FooterSettings = {
  copyrightName: string
  email: string
  registration: string
  links: FooterLink[]
  showCredit: boolean
  creditPrefix: string
  creditLabel: string
  creditHref: string
}

export type SiteSettings = {
  siteName: string
  brandLabel: string
  brandTagline: string
  registrationLabel: string
  formTitle: string
  footer: FooterSettings
}

const defaults: SiteSettings = {
  siteName: 'Your Site Name',
  brandLabel: 'agdTemplate',
  brandTagline: 'Tagline',
  registrationLabel: 'Registration',
  formTitle: 'Contact us',
  footer: {
    copyrightName: 'Your Site Name',
    email: '',
    registration: '',
    links: [],
    showCredit: true,
    creditPrefix: 'Site by',
    creditLabel: 'Analogue Gone Digital',
    creditHref: 'https://analoguegonedigital.co.uk',
  },
}

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback
}

function normalizeLinks(value: unknown): FooterLink[] {
  if (!Array.isArray(value)) return []
  return value
    .map((item) => {
      if (!item || typeof item !== 'object') return null
      const row = item as Record<string, unknown>
      const label = asString(row.label, '').trim()
      const href = asString(row.href, '').trim()
      if (!label || !href) return null
      return { label, href }
    })
    .filter((link): link is FooterLink => link !== null)
}

function normalizeFooter(value: unknown): FooterSettings {
  const raw =
    value && typeof value === 'object'
      ? (value as Record<string, unknown>)
      : {}
  return {
    copyrightName: asString(raw.copyrightName, defaults.footer.copyrightName),
    email: asString(raw.email, defaults.footer.email),
    registration: asString(raw.registration, defaults.footer.registration),
    links: normalizeLinks(raw.links),
    showCredit: asBoolean(raw.showCredit, defaults.footer.showCredit),
    creditPrefix: asString(raw.creditPrefix, defaults.footer.creditPrefix),
    creditLabel: asString(raw.creditLabel, defaults.footer.creditLabel),
    creditHref: asString(raw.creditHref, defaults.footer.creditHref),
  }
}

function loadSettings(): SiteSettings {
  const parsed = parse(settingsRaw) as Record<string, unknown> | null
  if (!parsed || typeof parsed !== 'object') return defaults
  return {
    siteName: asString(parsed.siteName, defaults.siteName),
    brandLabel: asString(parsed.brandLabel, defaults.brandLabel),
    brandTagline: asString(parsed.brandTagline, defaults.brandTagline),
    registrationLabel: asString(
      parsed.registrationLabel,
      defaults.registrationLabel,
    ),
    formTitle: asString(parsed.formTitle, defaults.formTitle),
    footer: normalizeFooter(parsed.footer),
  }
}

export const settings: SiteSettings = loadSettings()
