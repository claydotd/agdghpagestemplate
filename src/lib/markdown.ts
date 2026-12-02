import { parse } from 'yaml'

export type PageFrontmatter = {
  title?: string
  nav_order?: number
  show_in_nav?: boolean
  show_contact_form?: boolean
  show_image?: boolean
  image?: string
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

export function showInNav(raw: string, defaultValue: boolean): boolean {
  const { frontmatter } = splitMarkdown(raw)
  return typeof frontmatter.show_in_nav === 'boolean'
    ? frontmatter.show_in_nav
    : defaultValue
}

/** Page photo from frontmatter: shown only when toggled on and a path is set. */
export function pageImage(
  raw: string,
  defaultShow = true,
): { show: boolean; src: string | null } {
  const { frontmatter } = splitMarkdown(raw)
  const src =
    typeof frontmatter.image === 'string' && frontmatter.image.trim()
      ? frontmatter.image.trim()
      : null
  const show =
    (typeof frontmatter.show_image === 'boolean'
      ? frontmatter.show_image
      : defaultShow) && !!src
  return { show, src }
}
