import { parse } from 'yaml'
import { normalizeLayout, type PageLayout } from './layouts'

export type PageFrontmatter = {
  title?: string
  nav_order?: number
  show_in_nav?: boolean
  show_contact_form?: boolean
  layout?: PageLayout | string
  column_1?: string
  column_2?: string
  column_3?: string
}

/**
 * Split raw Markdown into optional YAML frontmatter and body.
 * Files without frontmatter return an empty frontmatter object and the full string as body.
 */
export function splitMarkdown(raw: string): {
  frontmatter: PageFrontmatter
  body: string
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) {
    return { frontmatter: {}, body: raw }
  }

  const parsed = parse(match[1]) as PageFrontmatter | null
  return {
    frontmatter: parsed && typeof parsed === 'object' ? parsed : {},
    body: match[2].trim(),
  }
}

export function markdownBody(raw: string): string {
  return splitMarkdown(raw).body
}

export function asMarkdownSlot(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

export function pageColumnsFromFrontmatter(
  frontmatter: PageFrontmatter,
  bodyFallback = '',
): {
  layout: PageLayout
  columns: [string, string, string]
} {
  const column1 = asMarkdownSlot(frontmatter.column_1)
  const column2 = asMarkdownSlot(frontmatter.column_2)
  const column3 = asMarkdownSlot(frontmatter.column_3)
  // Legacy pages that still use a markdown body land in column 1.
  const first = column1 || bodyFallback

  return {
    layout: normalizeLayout(frontmatter.layout),
    columns: [first, column2, column3],
  }
}
