import { useEffect } from 'react'
import { Feather } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'

const navigation = [
  { to: '/', label: '首页', end: true },
  { to: '/chinese', label: '中文习作', end: false },
  { to: '/english', label: 'English', end: false },
  { to: '/about', label: '关于小岛', end: false },
]

export default function SiteLayout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">跳到正文</a>
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="小小写作岛首页">
            <span className="brand__mark" aria-hidden="true">
              <Feather size={20} strokeWidth={1.5} />
            </span>
            <span className="brand__text">
              <strong>小小写作岛</strong>
              <small>LITTLE WRITING ISLAND</small>
            </span>
          </Link>
          <nav className="site-nav" aria-label="主导航">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => isActive ? 'site-nav__link is-active' : 'site-nav__link'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <p className="footer-title">把想法留下，让成长有迹可循。</p>
            <p>这里保存一个孩子的中文与英文习作。</p>
          </div>
          <p className="footer-note">由家长协助维护 · 不公开学校与个人信息<br />© {new Date().getFullYear()} 小小写作岛</p>
        </div>
      </footer>
    </div>
  )
}
