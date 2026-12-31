import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, Search, X } from 'lucide-react'
import { Link } from 'react-router'
import PostList from '../components/PostList'
import WritingPrompt from '../components/WritingPrompt'
import { categoryNames, formatDate, posts, type PostCategory } from '../content/posts'

type Filter = 'all' | PostCategory

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: '全部文章' },
  { value: 'chinese', label: '中文习作' },
  { value: 'english', label: 'English Notes' },
]

export default function Home() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const featured = posts[0]

  const visiblePosts = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    return posts.filter((post) => {
      const matchesCategory = filter === 'all' || post.category === filter
      const matchesSearch = !keyword || [post.title, post.excerpt, post.topic, ...post.content]
        .join(' ')
        .toLowerCase()
        .includes(keyword)
      return matchesCategory && matchesSearch
    })
  }, [filter, query])

  function resetPosts() {
    setFilter('all')
    setQuery('')
  }

  return (
    <>
      <section className="container home-hero">
        <div className="home-hero__main">
          <p className="section-label">WRITE · NOTICE · GROW</p>
          <h1>把每一个小想法，<br />写成自己的故事。</h1>
          <p className="home-hero__intro">这里收集中文与英文的小习作。<br />一场雨、一本书、一个奇怪的念头，都值得写下来。</p>
          <a href="#latest" className="primary-link">开始阅读 <ArrowDown size={18} strokeWidth={1.7} aria-hidden="true" /></a>
        </div>
        <aside className="home-hero__aside" aria-label="小岛写作约定">
          <span className="handwritten">Little things,<br />worth writing about.</span>
          <div className="hero-rule" />
          <p>不比文笔，不赶进度。<br />先看见，再写下。</p>
        </aside>
      </section>

      <section className="container featured-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <p className="section-label">最近更新</p>
          <span>{formatDate(featured.date)}</span>
        </div>
        <Link to={`/post/${featured.slug}`} className="featured-link">
          <div>
            <p className="featured-category">{categoryNames[featured.category]} · {featured.topic}</p>
            <h2 id="featured-title">{featured.title}</h2>
          </div>
          <p>{featured.excerpt}</p>
          <span className="featured-arrow" aria-hidden="true"><ArrowRight size={25} strokeWidth={1.4} /></span>
        </Link>
      </section>

      <section className="container island-note" aria-label="博客简介">
        <p>这里不是作文展览馆，<br />而是一块可以自由尝试的练习田。</p>
        <div className="island-note__stats">
          <span><strong>{posts.length}</strong> 篇示例文章</span>
          <span><strong>{posts.filter((post) => post.category === 'chinese').length}</strong> 篇中文</span>
          <span><strong>{posts.filter((post) => post.category === 'english').length}</strong> 篇英文</span>
        </div>
      </section>

      <div className="container">
        <WritingPrompt />
      </div>

      <section className="container latest-section" id="latest" aria-labelledby="latest-title">
        <div className="latest-heading">
          <div>
            <p className="section-label">ALL STORIES</p>
            <h2 id="latest-title">文章</h2>
          </div>
          <label className="search-field">
            <span className="sr-only">搜索所有文章</span>
            <Search size={18} strokeWidth={1.6} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索文章"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="清空搜索">
                <X size={17} aria-hidden="true" />
              </button>
            )}
          </label>
        </div>

        <div className="filter-row" role="group" aria-label="按栏目筛选文章">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              className={filter === item.value ? 'filter-button is-active' : 'filter-button'}
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </button>
          ))}
          <span className="filter-count">{visiblePosts.length} 篇</span>
        </div>

        {visiblePosts.length > 0 ? (
          <PostList items={visiblePosts} />
        ) : (
          <div className="empty-state" role="status">
            <h3>这一页暂时空着</h3>
            <p>换一个关键词或栏目试试。</p>
            <button type="button" className="text-button" onClick={resetPosts}>查看全部文章</button>
          </div>
        )}
      </section>
    </>
  )
}
