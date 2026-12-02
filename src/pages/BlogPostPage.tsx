import { Link, Navigate, useParams } from 'react-router-dom'
import MarkdownContent from '../components/MarkdownContent'
import { getPostBySlug } from '../lib/blog'

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function BlogPostPage() {
  const { slug = '' } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  return (
    <article className="page blog-post">
      <Link className="blog-post__back" to="/blog">
        Back to blog
      </Link>
      <h1>{post.title}</h1>
      <div className="blog-post__meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.tags.length > 0 ? (
          <ul className="blog-post__tags">
            {post.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
      </div>
      <MarkdownContent>{post.content}</MarkdownContent>
    </article>
  )
}
