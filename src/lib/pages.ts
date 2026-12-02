import { parse } from 'yaml'
import pagesRaw from '../content/pages.yml?raw'
import { getPostBySlug } from './blog'
import { type PageLayout } from './layouts'
import { pageColumnsFromFrontmatter, splitMarkdown } from './markdown'

export type PageBlock = {
  id: string
  title: string
  order: number
  layout: PageLayout
  columns: [string, string, string]
}

export type SitePage = {
  slug: string
  title: string
  navOrder: number
  showInNav: boolean
  showContactForm: boolean
  blocks: PageBlock[]
}

type PageMeta = {
  slug: string
  title: string
  nav_order: number
  show_in_nav: boolean
  show_contact_form: boolean
}

const RESERVED_FOLDERS = new Set(['blogs'])

const rawBlocks = import.meta.glob('../content/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value.trim() : fallback
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function loadPageMeta(): PageMeta[] {
  const parsed = parse(pagesRaw) as { pages?: unknown } | null
  if (!parsed || !Array.isArray(parsed.pages)) return []

  return parsed.pages
    .map((item) => {
      if (!item || typeof item !== 'object') return null
      const row = item as Record<string, unknown>
      const slug = asString(row.slug)
      if (!slug || RESERVED_FOLDERS.has(slug)) return null
      return {
        slug,
        title: asString(row.title, slug.charAt(0).toUpperCase() + slug.slice(1)),
        nav_order: asNumber(row.nav_order, 100),
        show_in_nav: asBoolean(row.show_in_nav, false),
        show_contact_form: asBoolean(row.show_contact_form, false),
      }
    })
    .filter((page): page is PageMeta => page !== null)
}

function folderAndFileFromPath(path: string): { folder: string; file: string } | null {
  const match = path.match(/\/content\/([^/]+)\/([^/]+)\.md$/i)
  if (!match) return null
  return { folder: match[1], file: match[2] }
}

function toBlock(id: string, raw: string): PageBlock {
  const { frontmatter, body } = splitMarkdown(raw)
  const { layout, columns } = pageColumnsFromFrontmatter(frontmatter, body)
  const title = asString(frontmatter.title, id)

  return {
    id,
    title,
    order: asNumber(frontmatter.order, 100),
    layout,
    columns,
  }
}

const blocksByFolder = new Map<string, PageBlock[]>()

for (const [path, raw] of Object.entries(rawBlocks)) {
  const parts = folderAndFileFromPath(path)
  if (!parts || RESERVED_FOLDERS.has(parts.folder)) continue

  const block = toBlock(parts.file, raw)
  const list = blocksByFolder.get(parts.folder) ?? []
  list.push(block)
  blocksByFolder.set(parts.folder, list)
}

for (const list of blocksByFolder.values()) {
  list.sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order
    return a.title.localeCompare(b.title)
  })
}

export const pages: SitePage[] = loadPageMeta()
  .map((meta) => ({
    slug: meta.slug,
    title: meta.title,
    navOrder: meta.nav_order,
    showInNav: meta.show_in_nav,
    showContactForm: meta.show_contact_form,
    blocks: blocksByFolder.get(meta.slug) ?? [],
  }))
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
