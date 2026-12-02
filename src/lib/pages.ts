import { type PageLayout } from './layouts'
import { pageColumnsFromFrontmatter, splitMarkdown } from './markdown'
import { getPostBySlug } from './blog'

export type SitePage = {
  slug: string
  title: string
  navOrder: number
  showInNav: boolean
  showContactForm: boolean
  layout: PageLayout
  columns: [string, string, string]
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
  const title =
    typeof frontmatter.title === 'string' && frontmatter.title.trim()
      ? frontmatter.title.trim()
      : slug.charAt(0).toUpperCase() + slug.slice(1)
  const { layout, columns } = pageColumnsFromFrontmatter(frontmatter, body)

  return {
    slug,
    title,
    navOrder:
      typeof frontmatter.nav_order === 'number' ? frontmatter.nav_order : 100,
    showInNav:
      typeof frontmatter.show_in_nav === 'boolean'
        ? frontmatter.show_in_nav
        : false,
    showContactForm:
      typeof frontmatter.show_contact_form === 'boolean'
        ? frontmatter.show_contact_form
        : false,
    layout,
    columns,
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

  if (cleaned === '/blog') {
    const blog = getPage('blog')
    return blog ? `${blog.title} | ${siteName}` : `Blog | ${siteName}`
  }

  if (cleaned.startsWith('/blog/')) {
    const slug = cleaned.slice('/blog/'.length)
    const post = getPostBySlug(slug)
    return post ? `${post.title} | ${siteName}` : `Blog | ${siteName}`
  }

  const slug = cleaned.replace(/^\//, '')
  const page = getPage(slug)
  return page ? `${page.title} | ${siteName}` : siteName
}
