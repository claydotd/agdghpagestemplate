import { useEffect, useId, useState } from 'react'
import { formHost, formPath, siteSlug } from '../siteSlug'
import { settings } from '../lib/settings'
import './FormEmbed.css'

/** Bump when public/embed/* changes so prod iframes skip stale cached CSS/JS. */
const EMBED_ASSETS_VERSION = '2'

type FormEmbedProps = {
  title?: string
}

function formLocation() {
  if (import.meta.env.DEV) {
    return {
      host: window.location.origin,
      path: `/__forms/${siteSlug}/`,
    }
  }
  return { host: formHost, path: formPath }
}

function parentBaseUrl() {
  const base = import.meta.env.BASE_URL || '/'
  const normalized = base.endsWith('/') ? base.slice(0, -1) : base
  return `${window.location.origin}${normalized}`
}

function formSrc() {
  const { host, path } = formLocation()
  const params = new URLSearchParams()
  params.set('parent', parentBaseUrl())
  params.set('assets', EMBED_ASSETS_VERSION)
  return `${host}${path}?${params.toString()}`
}

export default function FormEmbed({
  title = settings.formTitle,
}: FormEmbedProps) {
  const titleId = useId()
  const [height, setHeight] = useState<number | null>(null)
  const src = formSrc()

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      const allowed = new Set([formHost, window.location.origin])
      if (!allowed.has(event.origin)) return
      if (event.data?.type !== 'agdforms:resize') return
      if (typeof event.data.height !== 'number' || !Number.isFinite(event.data.height)) {
        return
      }
      setHeight(Math.max(320, Math.ceil(event.data.height)))
    }

    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <section className="form-embed" id="enquiry" aria-labelledby={titleId}>
      <h2 id={titleId} className="form-embed__title visually-hidden">
        {title}
      </h2>
      <iframe
        className="form-embed__frame"
        title={title}
        src={src}
        loading="lazy"
        style={{ height: height == null ? '0px' : `${height}px` }}
      />
    </section>
  )
}
