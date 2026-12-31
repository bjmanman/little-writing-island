import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="container empty-page">
      <p className="section-label">404 · LOST PAGE</p>
      <h1>这张纸暂时是空白的。</h1>
      <p>也许文章换了位置，也许它还没有写好。</p>
      <Link to="/" className="inline-link"><ArrowLeft size={18} aria-hidden="true" /> 回到首页</Link>
    </div>
  )
}
