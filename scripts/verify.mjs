import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'

const baseURL = process.env.BASE_URL || 'http://localhost:7100'
const outputDir = new URL('../.checks/', import.meta.url)
await mkdir(outputDir, { recursive: true })

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_PATH || undefined,
})

const results = {
  baseURL,
  pages: [],
  interactions: [],
  consoleErrors: [],
  notFoundResponses: [],
  overflow: [],
}

async function makePage(context, viewport) {
  const page = await context.newPage({ viewport })
  page.on('console', (message) => {
    if (message.type() === 'error') results.consoleErrors.push(message.text())
  })
  page.on('pageerror', (error) => results.consoleErrors.push(error.message))
  page.on('response', (response) => {
    if (response.status() === 404) results.notFoundResponses.push(response.url())
  })
  return page
}

async function inspect(page, name, url, viewport) {
  await page.goto(`${baseURL}${url}`, { waitUntil: 'networkidle' })
  const metrics = await page.evaluate(() => {
    const resources = performance.getEntriesByType('resource')
    return {
      title: document.title,
      heading: document.querySelector('h1')?.textContent?.trim(),
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      requestCount: resources.length,
      transferredBytes: resources.reduce((total, resource) => total + (resource.transferSize || 0), 0),
    }
  })
  results.pages.push({ name, url, viewport, ...metrics })
  if (metrics.documentWidth > metrics.viewportWidth) results.overflow.push({ name, viewport, ...metrics })
  const screenshotPath = decodeURIComponent(new URL(`${name}.png`, outputDir).pathname).replace(/^\/([A-Za-z]:)/, '$1')
  await page.screenshot({ path: screenshotPath, fullPage: true })
}

const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
await context.grantPermissions(['clipboard-read', 'clipboard-write'])
const page = await makePage(context)

const routes = [
  ['home-desktop', '/', '小小写作岛'],
  ['chinese-desktop', '/#/chinese', '中文习作'],
  ['english-desktop', '/#/english', 'English Notes'],
  ['about-desktop', '/#/about', '关于小岛'],
  ['post-desktop', '/#/post/after-the-rain', '雨停以后'],
  ['not-found-desktop', '/#/not-a-real-page', '404'],
]

for (const [name, url] of routes) {
  await inspect(page, name, url, { width: 1440, height: 1000 })
}

await page.goto(`${baseURL}/`, { waitUntil: 'networkidle' })
const firstPrompt = await page.locator('.prompt-panel h2').textContent()
await page.getByRole('button', { name: '换一个题目' }).click()
const secondPrompt = await page.locator('.prompt-panel h2').textContent()
results.interactions.push({ name: '切换写作题目', passed: firstPrompt !== secondPrompt })

await page.getByRole('button', { name: '中文习作', exact: true }).click()
results.interactions.push({ name: '首页栏目筛选', passed: await page.locator('.post-row').count() === 4 })

await page.getByRole('searchbox', { name: '搜索所有文章' }).fill('没有这篇文章的关键词')
results.interactions.push({ name: '搜索空状态', passed: await page.getByText('这一页暂时空着').isVisible() })
await page.getByRole('button', { name: '查看全部文章' }).click()
results.interactions.push({ name: '重置筛选', passed: await page.locator('.post-row').count() === 8 })

for (const [label, hash] of [['中文习作', '#/chinese'], ['English', '#/english'], ['关于小岛', '#/about']]) {
  await page.getByRole('link', { name: label, exact: true }).first().click()
  results.interactions.push({ name: `导航：${label}`, passed: new URL(page.url()).hash === hash })
}
await page.getByRole('link', { name: '小小写作岛首页' }).click()
results.interactions.push({ name: '导航：首页', passed: new URL(page.url()).hash === '#/' })

await page.goto(`${baseURL}/#/post/after-the-rain`, { waitUntil: 'networkidle' })
await page.getByRole('button', { name: '复制文章链接' }).click()
const copySucceeded = await page.getByText('链接已复制').waitFor({ state: 'visible', timeout: 5000 }).then(() => true).catch(() => false)
results.interactions.push({ name: '复制文章链接', passed: copySucceeded })
await page.evaluate(() => {
  window.__printCalled = false
  window.print = () => { window.__printCalled = true }
})
await page.getByRole('button', { name: '打印或保存 PDF' }).click()
results.interactions.push({ name: '打印文章', passed: await page.evaluate(() => window.__printCalled) })
await page.getByRole('link', { name: /较早一篇/ }).click()
results.interactions.push({ name: '相邻文章导航', passed: page.url().includes('my-small-garden') })

await page.goto(`${baseURL}/#/chinese`, { waitUntil: 'networkidle' })
await page.getByRole('searchbox', { name: '搜索本栏目文章' }).fill('没有结果')
results.interactions.push({ name: '栏目搜索空状态', passed: await page.getByText('没有找到这篇文章').isVisible() })
await page.getByRole('button', { name: '清空搜索', exact: true }).last().click()
results.interactions.push({ name: '栏目清空搜索', passed: await page.locator('.post-row').count() === 4 })

const mobileContext = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })
const mobilePage = await makePage(mobileContext)
await inspect(mobilePage, 'home-mobile', '/', { width: 375, height: 812 })
await inspect(mobilePage, 'post-mobile', '/#/post/after-the-rain', { width: 375, height: 812 })

results.passed = results.consoleErrors.length === 0
  && results.notFoundResponses.length === 0
  && results.overflow.length === 0
  && results.interactions.every((item) => item.passed)

await writeFile(new URL('results.json', outputDir), JSON.stringify(results, null, 2))
await browser.close()

console.log(JSON.stringify(results, null, 2))
if (!results.passed) process.exitCode = 1
