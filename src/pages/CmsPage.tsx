import { Link, useParams } from 'react-router-dom'
import FormEmbed from '../components/FormEmbed'
import MarkdownContent from '../components/MarkdownContent'
import { assetUrl } from '../lib/assetUrl'
import { getPage } from '../lib/pages'
import { settings } from '../lib/settings'

type CmsPageProps = {
  /** Force a slug (used for the home index route). */
  slug?: string
}

export default function CmsPage({ slug: slugProp }: CmsPageProps) {
  const params = useParams()
  const slug = slugProp ?? params.slug ?? ''
  const page = getPage(slug)

  if (!page) {
    return (
      <section className="page">
        <h1>Page not found</h1>
        <p>
          No page exists for <code>/{slug}</code>.{' '}
          <Link to="/">Back home</Link>
        </p>
      </section>
    )
  }

  return (
    <section className="page">
      <div className={`page-layout${page.showImage ? ' page-layout--with-image' : ''}`}>
        <div className="page-layout__content">
          <MarkdownContent>{page.body}</MarkdownContent>
          {page.showContactForm ? (
            <FormEmbed title={settings.formTitle} />
          ) : null}
        </div>
        {page.showImage && page.image ? (
          <img
            className="page-layout__image"
            src={assetUrl(page.image)}
            alt=""
          />
        ) : null}
      </div>
    </section>
  )
}
