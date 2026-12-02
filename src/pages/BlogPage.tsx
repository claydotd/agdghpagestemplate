import { Link } from 'react-router-dom'
import FormEmbed from '../components/FormEmbed'
import PageColumns from '../components/PageColumns'
import { blogPosts } from '../lib/blog'
import { getPage } from '../lib/pages'
import { settings } from '../lib/settings'

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPage() {
  const page = getPage('blog')

  return (
    <section className="page blog-page">
      {page ? (
        <PageColumns layout={page.layout} columns={page.columns} />
      ) : (
        <h1>Blog</h1>
      )}

      {blogPosts.length === 0 ? (
        <p className="blog-empty">No posts yet. Add one in the Blog collection.</p>
      ) : (
        <ul className="blog-list">
          {blogPosts.map((post) => (
            <li key={post.slug} className="blog-list__item">
              <h2 className="blog-list__title">
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <time className="blog-list__date" dateTime={post.date}>
                {formatDate(post.date)}
              </time>
              {post.excerpt ? (
                <p className="blog-list__excerpt">{post.excerpt}</p>
              ) : null}
              {post.tags.length > 0 ? (
                <ul className="blog-list__tags">
                  {post.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      )}

      {page?.showContactForm ? (
        <FormEmbed title={settings.formTitle} />
      ) : null}
    </section>
  )
}
