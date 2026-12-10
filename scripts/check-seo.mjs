// scripts/check-seo.mjs — 全站 SEO / GEO 实测门禁（对已启动的站点逐页校验 SSR HTML）
// chromacheck v1.19.0
// 用法：npm run build && npm run start（另开终端）→ npm run check:seo
// 环境变量：SEO_BASE_URL（默认 http://127.0.0.1:3000）
// 结果写入 reports/seo-check.json；退出码非 0 表示存在不满足项。
import fs from 'node:fs';
import path from 'node:path';

const BASE = (process.env.SEO_BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');
const SITE = 'https://chroma.appti.cn';
const errors = [];
const warnings = [];
const pages = [];

const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, '');
const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

async function get(urlPath) {
  const res = await fetch(`${BASE}${urlPath}`, { redirect: 'manual' });
  const body = await res.text();
  return { status: res.status, body, headers: res.headers };
}

function jsonLdTypes(html) {
  const types = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const parsed = JSON.parse(m[1]);
      const list = Array.isArray(parsed) ? parsed : [parsed];
      for (const node of list) if (node['@type']) types.push(String(node['@type']));
    } catch {
      types.push('INVALID_JSON');
    }
  }
  return types;
}

function checkPage(urlPath, html) {
  const head = html.split('</head>')[0];
  const visible = strip(html);
  const title = decode((head.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
  const desc = decode((head.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || [])[1] || '');
  const canonical = (head.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i) || [])[1] || '';
  const robots = (head.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i) || [])[1] || '';
  const h1 = (visible.match(/<h1[\s>]/gi) || []).length;
  const types = jsonLdTypes(html);
  const hasBreadcrumbNav = /aria-label="面包屑导航"/.test(html);
  const expectedCanonical = `${SITE}${urlPath === '/' ? '' : urlPath}`;
  const label = urlPath;

  if (!title) errors.push(`${label}: 缺少 <title>`);
  if (title.length > 70) warnings.push(`${label}: title ${title.length} 字，移动端 SERP 可能截断`);
  if (desc.length < 50 || desc.length > 160) errors.push(`${label}: description 长度 ${desc.length}（要求 50–160）`);
  if (canonical !== expectedCanonical) errors.push(`${label}: canonical=${canonical || '(空)'}，应为 ${expectedCanonical}`);
  if (h1 !== 1) errors.push(`${label}: H1 数量 ${h1}，应恰好 1 个`);
  if (/noindex/.test(robots)) errors.push(`${label}: 可索引页出现 noindex`);
  if (!types.includes('WebPage') && !types.includes('CollectionPage')) errors.push(`${label}: 缺少 WebPage/CollectionPage 结构化数据`);
  if (types.includes('INVALID_JSON')) errors.push(`${label}: JSON-LD 解析失败`);
  if (urlPath !== '/' && !hasBreadcrumbNav) errors.push(`${label}: 缺少可见面包屑导航`);
  if (urlPath !== '/' && !types.includes('BreadcrumbList')) errors.push(`${label}: 缺少 BreadcrumbList`);
  if (!/<html[^>]+lang="zh/i.test(html)) errors.push(`${label}: <html lang> 非中文`);
  if (!/<meta[^>]+name="viewport"/i.test(head)) errors.push(`${label}: 缺少 viewport（移动端适配）`);

  pages.push({ path: urlPath, title, titleLen: title.length, descLen: desc.length, h1, canonical, jsonLd: types });
}

function checkPrivate(urlPath, html) {
  const robots = (html.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i) || [])[1] || '';
  if (!/noindex/.test(robots)) errors.push(`${urlPath}: 私有页缺少 noindex`);
}

async function main() {
  const sitemapRes = await get('/sitemap.xml');
  if (sitemapRes.status !== 200) throw new Error(`sitemap.xml 状态 ${sitemapRes.status}`);
  const locs = [...sitemapRes.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length === 0) throw new Error('sitemap.xml 未解析到 URL');
  for (const loc of locs) {
    if (!loc.startsWith(SITE)) errors.push(`sitemap: ${loc} 非规范域名`);
  }

  const paths = locs.map((u) => u.replace(SITE, '') || '/');
  const titles = new Map();
  for (const p of paths) {
    const res = await get(p);
    if (res.status !== 200) {
      errors.push(`${p}: HTTP ${res.status}`);
      continue;
    }
    checkPage(p, res.body);
    const t = pages[pages.length - 1]?.title;
    if (t) titles.set(t, (titles.get(t) || 0) + 1);
  }
  for (const [t, n] of titles) if (n > 1) errors.push(`重复 title（${n} 个页面）：${t}`);

  for (const p of ['/history', '/test/batch', '/offline']) {
    const res = await get(p);
    if (res.status !== 200) errors.push(`${p}: HTTP ${res.status}`);
    else checkPrivate(p, res.body);
  }

  const robots = await get('/robots.txt');
  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'CCBot', 'Google-Extended']) {
    if (!robots.body.includes(bot)) errors.push(`robots.txt 未声明 ${bot}`);
  }
  if (!robots.body.includes('Sitemap:')) errors.push('robots.txt 缺少 Sitemap 声明');

  const llms = await get('/llms.txt');
  if (llms.status !== 200) errors.push(`llms.txt HTTP ${llms.status}`);
  else if (!llms.body.includes('/llms-full.txt')) errors.push('llms.txt 未链接 llms-full.txt');
  const llmsFull = await get('/llms-full.txt');
  if (llmsFull.status !== 200) errors.push(`llms-full.txt HTTP ${llmsFull.status}`);
  else if (!llmsFull.body.includes('医学免责声明')) errors.push('llms-full.txt 缺少医学免责声明');

  const outDir = path.join(process.cwd(), 'reports');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, 'seo-check.json'),
    JSON.stringify({ base: BASE, pages: pages.length, warnings, errors, detail: pages }, null, 2),
    'utf8',
  );

  if (warnings.length) {
    console.warn(`SEO 提醒（${warnings.length}）：`);
    for (const w of warnings.slice(0, 20)) console.warn(` - ${w}`);
  }
  if (errors.length) {
    console.error(`SEO 校验失败（${errors.length}）：`);
    for (const e of errors.slice(0, 40)) console.error(` - ${e}`);
    process.exit(1);
  }
  console.log(`SEO 校验通过：${pages.length} 个可索引页 + 3 个私有页，全部满足 title/description/canonical/H1/结构化数据/面包屑`);
}

main().catch((err) => {
  console.error(`SEO 校验异常：${err.message}`);
  process.exit(1);
});
