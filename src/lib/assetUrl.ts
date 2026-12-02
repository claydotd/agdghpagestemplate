const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Prefix site-relative paths with Vite's BASE_URL (e.g. `/images/foo.webp`). */
export function assetUrl(path: string): string {
  if (path.startsWith('/') && !path.startsWith('//')) {
    return `${baseUrl}${path}`
  }
  return path
}
