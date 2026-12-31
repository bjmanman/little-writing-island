import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Copy, Printer } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { categoryNames, formatDate, posts, readingTime } from '../content/posts'
import NotFoundPage from './NotFoundPage'

export default function PostPage() {
  const { slug } = useParams()
  const [copyStatus, setCopyStatus] = useState('')
  const postIndex = posts.findIndex((item) => item.slug === slug)

  if (postIndex < 0) return <NotFoundPage />

  const post = posts[postIndex]
  const newerPost = posts[postIndex - 1]
  const olderPost = posts[postIndex + 1]

  async function copyLink() {
    let copied = false
    try {
      await navigator.clipboard.writeText(window.location.href)
      copied = true
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = window.location.href
      textArea.style.position = 'fixed'
      textArea.style.opacity = '0'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      copied = document.execCommand('copy')
      textArea.remove()
    }
    setCopyStatus(copied ? '链接已复制' : '请复制浏览器地址栏中的链接')
  }

  return (
    <article className="container article-page">
      <Link to={post.category === 'chinese' ? '/chinese' : '/english'} className="back-link">
        <ArrowLeft size={17} aria-hidden="true" /> 返回{categoryNames[post.category]}
      </Link>

      <header className="article-header">
        <div className="article-meta">
          <span>{categoryNames[post.category]}</span>
          <span aria-hidden="true">·</span>
          <span>{post.topic}</span>
        </div>
        <h1>{post.title}</h1>
        <p className="article-excerpt">{post.excerpt}</p>
        <div className="article-byline">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{readingTime(post)} 分钟阅读</span>
        </div>
      </header>

      <div className="article-body">
        {post.content.map((paragraph, index) => (
          <p key={index} className={index === 0 ? 'article-lead' : undefined}>{paragraph}</p>
        ))}
      </div>

      <div className="article-actions" aria-label="文章操作">
        <button type="button" onClick={copyLink}>
          {copyStatus === '链接已复制' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
          {copyStatus || '复制文章链接'}
        </button>
        <button type="button" onClick={() => window.print()}>
          <Printer size={17} aria-hidden="true" /> 打印或保存 PDF
        </button>
      </div>

      <p className="article-end" aria-label="全文完">· · ·</p>

      <nav className="article-neighbors" aria-label="相邻文章">
        {olderPost ? (
          <Link to={`/post/${olderPost.slug}`} className="neighbor-link">
            <span><ArrowLeft size={16} aria-hidden="true" /> 较早一篇</span>
            <strong>{olderPost.title}</strong>
          </Link>
        ) : <span />}
        {newerPost ? (
          <Link to={`/post/${newerPost.slug}`} className="neighbor-link neighbor-link--next">
            <span>较晚一篇 <ArrowRight size={16} aria-hidden="true" /></span>
            <strong>{newerPost.title}</strong>
          </Link>
        ) : <span />}
      </nav>
    </article>
  )
}
