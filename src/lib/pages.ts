import { splitMarkdown, type PageFrontmatter } from './markdown'

export type SitePage = {
  slug: string
  title: string
  navOrder: number
  showInNav: boolean
  showContactForm: boolean
  showImage: boolean
  image: string | null
  body: string
  raw: string
}

const rawModules = import.meta.glob('../content/pages/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function slugFromPath(path: string): string {
  const file = path.split('/').pop() || ''
  return file.replace(/\.md$/i, '')
}

function toPage(slug: string, raw: string): SitePage {
  const { frontmatter, body } = splitMarkdown(raw)
  const fm = frontmatter as PageFrontmatter
  const title =
    typeof fm.title === 'string' && fm.title.trim()
      ? fm.title.trim()
      : slug.charAt(0).toUpperCase() + slug.slice(1)
  const image =
    typeof fm.image === 'string' && fm.image.trim() ? fm.image.trim() : null
  const showImage =
    (typeof fm.show_image === 'boolean' ? fm.show_image : true) && !!image

  return {
    slug,
    title,
    navOrder: typeof fm.nav_order === 'number' ? fm.nav_order : 100,
    showInNav: typeof fm.show_in_nav === 'boolean' ? fm.show_in_nav : false,
    showContactForm:
      typeof fm.show_contact_form === 'boolean' ? fm.show_contact_form : false,
    showImage,
    image,
    body,
    raw,
  }
}

export const pages: SitePage[] = Object.entries(rawModules)
  .map(([path, raw]) => toPage(slugFromPath(path), raw))
  .sort((a, b) => {
    if (a.navOrder !== b.navOrder) return a.navOrder - b.navOrder
    return a.title.localeCompare(b.title)
  })

const bySlug = new Map(pages.map((page) => [page.slug, page]))

export function getPage(slug: string): SitePage | undefined {
  return bySlug.get(slug)
}

export function getNavPages(): SitePage[] {
  return pages.filter((page) => page.showInNav)
}

export function titleForPath(pathname: string, siteName: string): string {
  const cleaned = pathname.replace(/\/$/, '') || '/'
  if (cleaned === '/' || cleaned === '') {
    const home = getPage('home')
    return home?.title && home.title !== siteName
      ? `${home.title} | ${siteName}`
      : siteName
  }
  const slug = cleaned.replace(/^\//, '')
  const page = getPage(slug)
  return page ? `${page.title} | ${siteName}` : siteName
}
