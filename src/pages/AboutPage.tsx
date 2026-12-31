import { ArrowRight, BookOpen, PencilLine, Sprout } from 'lucide-react'
import { Link } from 'react-router'

export default function AboutPage() {
  return (
    <div className="container page-content about-page">
      <header className="about-hero">
        <p className="section-label">ABOUT THIS LITTLE ISLAND</p>
        <h1>写作不是为了<br />变成“别人家的孩子”。</h1>
        <p>而是为了更仔细地观察生活，更清楚地表达自己，<br className="desktop-break" />也为长大以后的我，留下一些小时候的证据。</p>
      </header>

      <section className="about-principles" aria-labelledby="principles-title">
        <h2 id="principles-title" className="sr-only">小岛的三个写作原则</h2>
        <article>
          <BookOpen size={23} strokeWidth={1.4} aria-hidden="true" />
          <h3>先读生活</h3>
          <p>一场雨、一顿早餐、一次散步，都可以是文章的开头。</p>
        </article>
        <article>
          <PencilLine size={23} strokeWidth={1.4} aria-hidden="true" />
          <h3>保留自己的声音</h3>
          <p>可以修改，但不必每句话都像范文。真实比华丽更重要。</p>
        </article>
        <article>
          <Sprout size={23} strokeWidth={1.4} aria-hidden="true" />
          <h3>慢慢长，不比较</h3>
          <p>不追求每天打卡，也不看阅读量。比上个月多发现一点，就很好。</p>
        </article>
      </section>

      <section className="about-note">
        <p className="section-label">给一起写作的大人</p>
        <h2>两个具体亮点，<br />再加一个小建议。</h2>
        <div>
          <p>孩子写完后，先指出真正打动你的句子，再选一个最值得修改的地方。不要同时纠正所有错别字、语法和标点，让表达的愿望跑在纠错前面。</p>
          <p>本站不设置公开评论，不展示访问量。文章发布前由家长审核，站名和作者均使用笔名。</p>
        </div>
      </section>

      <Link to="/" className="inline-link">回到小岛，读一篇文章 <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
  )
}
