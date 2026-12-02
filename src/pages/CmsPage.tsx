import { Link, useParams } from 'react-router-dom'
import FormEmbed from '../components/FormEmbed'
import PageColumns from '../components/PageColumns'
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
      <PageColumns layout={page.layout} columns={page.columns} />
      {page.showContactForm ? <FormEmbed title={settings.formTitle} /> : null}
    </section>
  )
}
