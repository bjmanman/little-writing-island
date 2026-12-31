# 小小写作岛

一个面向小学生的极简双语写作博客。使用 React、TypeScript 和 Vite 构建，可通过 GitHub Pages 免费托管。示例文章均为占位内容，请在公开前替换为孩子自己的作品。

## 本地预览

```bash
npm install
npm run dev
```

开发服务器支持追加参数，例如：

```bash
npm run dev -- --port 7100
```

## 构建

```bash
npm run build
npm run preview
```

构建结果位于 `dist/`。

## 替换文章

所有文章集中在 `src/content/posts.ts`。每篇文章使用以下结构：

```ts
{
  slug: 'a-unique-english-name',
  title: '文章标题',
  excerpt: '一两句话摘要。',
  date: '2026-12-20',
  category: 'chinese', // 英文文章使用 english
  topic: '观察日记',
  content: [
    '第一段。',
    '第二段。',
  ],
}
```

新增文章时，将完整对象加入 `posts` 数组；首页、分类页、搜索和文章导航会自动更新。`slug` 必须唯一，且建议只使用小写英文字母、数字和连字符。

站名、导航和页脚位于 `src/components/SiteLayout.tsx`，页面说明位于 `src/pages/AboutPage.tsx`，写作题目位于 `src/content/posts.ts` 的 `writingPrompts` 数组。

## 发布到 GitHub Pages

1. 在 GitHub 创建一个新仓库，并将本项目推送到 `main` 分支。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
4. 推送代码后，`.github/workflows/deploy.yml` 会自动构建并发布。
5. 在 **Actions** 中确认工作流完成，再从 **Pages** 页面打开实际地址。

本站使用 HashRouter，因此文章地址形如 `#/post/after-the-rain`，在 GitHub 项目仓库的子路径下也能直接打开，不需要额外重写规则。

## 维护与儿童隐私

- 公开前替换所有示例文章，不写入真实姓名、学校、班级、住址或固定行程。
- 图片应另行压缩，并移除定位等元数据；当前版本默认不使用图片。
- 每次发布前检查文章内容，由家长保管 GitHub 账号并开启双重验证。
- 本地保留项目副本，重要文章另存为文档；GitHub 仓库不应成为唯一备份。
