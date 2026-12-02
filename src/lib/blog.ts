import { parse } from 'yaml'

export type BlogFrontmatter = {
  title?: string
  date?: string
  tags?: string[]
  excerpt?: string
}

export type BlogPost = {
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
  content: string
}

const rawPosts = import.meta.glob('../content/blogs/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function isIgnoredBlogFilePath(path: string): boolean {
  const fileName = path.split('/').pop() ?? ''
  return fileName.startsWith('_') || fileName.startsWith('.')
}

function slugFromPath(path: string): string {
  return path.split('/').pop()?.replace(/\.md$/i, '') ?? ''
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function asTags(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value
    .map((tag) => asString(tag))
    .filter((tag) => tag.length > 0)
}

function parsePost(
  path: string,
  rawMarkdown: string,
): BlogPost | null {
  const match = rawMarkdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return null

  const frontmatter = parse(match[1]) as BlogFrontmatter | null
  if (!frontmatter || typeof frontmatter !== 'object') return null

  const title = asString(frontmatter.title)
  const date = asString(frontmatter.date)
  if (!title || !date) return null

  return {
    slug: slugFromPath(path),
    title,
    date,
    excerpt: asString(frontmatter.excerpt),
    tags: asTags(frontmatter.tags),
    content: match[2].trim(),
  }
}

function asTimestamp(date: string): number {
  const parsed = new Date(date).getTime()
  return Number.isNaN(parsed) ? 0 : parsed
}

export const blogPosts: BlogPost[] = Object.entries(rawPosts)
  .filter(([path]) => !isIgnoredBlogFilePath(path))
  .map(([path, markdown]) => parsePost(path, markdown))
  .filter((post): post is BlogPost => post !== null)
  .sort((a, b) => asTimestamp(b.date) - asTimestamp(a.date))

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
