import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { categoryNames, formatDate, type Post } from '../content/posts'

interface PostListProps {
  items: Post[]
}

export default function PostList({ items }: PostListProps) {
  return (
    <div className="post-list">
      {items.map((post) => (
        <article className="post-row" key={post.slug}>
          <div className="post-row__meta">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.topic}</span>
          </div>
          <div className="post-row__body">
            <Link to={`/post/${post.slug}`} className="post-row__link">
              <span className="post-row__category">{categoryNames[post.category]}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span className="post-row__read">
                阅读全文 <ArrowUpRight size={17} strokeWidth={1.7} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
