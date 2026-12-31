import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import PostList from '../components/PostList'
import { categoryNames, posts, type PostCategory } from '../content/posts'

interface ArchivePageProps {
  category: PostCategory
}

const descriptions: Record<PostCategory, string> = {
  chinese: '观察、阅读、想象，还有那些值得被认真记住的小事。',
  english: 'Small moments, simple words, and a little more confidence each week.',
}

export default function ArchivePage({ category }: ArchivePageProps) {
  const [query, setQuery] = useState('')
  const categoryPosts = useMemo(() => posts.filter((post) => post.category === category), [category])
  const visiblePosts = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    if (!keyword) return categoryPosts
    return categoryPosts.filter((post) =>
      [post.title, post.excerpt, post.topic, ...post.content]
        .join(' ')
        .toLowerCase()
        .includes(keyword),
    )
  }, [categoryPosts, query])

  return (
    <div className="container page-content">
      <header className="archive-header">
        <p className="section-label">{category === 'chinese' ? 'CHINESE WRITING' : 'ENGLISH WRITING'}</p>
        <h1>{categoryNames[category]}</h1>
        <p>{descriptions[category]}</p>
      </header>

      <div className="archive-tools">
        <p><strong>{visiblePosts.length}</strong> 篇文章</p>
        <label className="search-field">
          <span className="sr-only">搜索本栏目文章</span>
          <Search size={18} strokeWidth={1.6} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索题目或内容"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label="清空搜索">
              <X size={17} aria-hidden="true" />
            </button>
          )}
        </label>
      </div>

      {visiblePosts.length > 0 ? (
        <PostList items={visiblePosts} />
      ) : (
        <div className="empty-state" role="status">
          <h2>没有找到这篇文章</h2>
          <p>换一个关键词试试，或者清空搜索。</p>
          <button type="button" className="text-button" onClick={() => setQuery('')}>清空搜索</button>
        </div>
      )}
    </div>
  )
}
