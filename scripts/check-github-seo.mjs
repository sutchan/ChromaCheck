// scripts/check-github-seo.mjs — GitHub 仓库页面 SEO / GEO 可验证审计
// chromacheck v1.18.1
// 用法：node scripts/check-github-seo.mjs
// 可选设置 GITHUB_TOKEN 以提高 API 限额；未设置时使用匿名公开 API。
// 产物写入 reports/github-seo.json；存在失败项时退出码为 1。
// 仅使用公开 GitHub REST API 与仓库页 HTML，不修改任何远端状态。

import fs from 'node:fs';
import path from 'node:path';

const OWNER = 'sutchan';
const REPO = 'ChromaCheck';
const SITE = 'https://chroma.appti.cn';
const ROOT = process.cwd();
const TOKEN = process.env.GITHUB_TOKEN;
const API_HEADERS = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'chromacheck-seo-audit',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

const REQUIRED_TOPICS = [
  'color-blindness-test',
  'color-vision-deficiency',
  'ishihara-test',
  'd15',
  'eye-health',
  'vision-screening',
  'nextjs',
  'privacy-first',
];

const REQUIRED_README = [
  '## 1. 项目简介',
  '## 2. 核心功能',
  '## 4. 快速开始',
  '## 8. 常见问题（FAQ）',
  '## 9. 项目信息（供搜索引擎与 AI 引用）',
  'color blindness test',
  'Ishihara test',
  'CITATION.cff',
];

const checks = [];
function check(name, ok, detail) {
  checks.push({ name, ok: Boolean(ok), detail });
}

async function request(url, options = {}, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fetch(url, { ...options, signal: AbortSignal.timeout(25000) });
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 800 * attempt));
    }
  }
  throw new Error(`${url} -> ${lastError?.cause?.code ?? lastError?.message ?? 'fetch failed'}`);
}

async function getJson(url) {
  const res = await request(url, { headers: API_HEADERS });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const repo = await getJson(`https://api.github.com/repos/${OWNER}/${REPO}`);
  const desc = repo.description ?? '';
  const topics = repo.topics ?? [];

  check('仓库名称保留品牌可检索词', /chromacheck/i.test(repo.name), repo.name);
  check('描述非空且不超过 350 字', desc.length > 0 && desc.length <= 350, `长度 ${desc.length}：${desc}`);
  check('描述覆盖中英文检索词', /色盲|色弱|色觉/.test(desc) && /color vision|color blindness/i.test(desc), desc);
  check('官网使用规范域名', repo.homepage === SITE, repo.homepage ?? '(空)');
  check('许可证为 MIT', repo.license?.spdx_id === 'MIT', repo.license?.spdx_id ?? '(无)');
  check('Topics 数量 ≥ 15', topics.length >= 15, `${topics.length} 个`);
  const missing = REQUIRED_TOPICS.filter((t) => !topics.includes(t));
  check('覆盖核心关键词 Topics', missing.length === 0, missing.length ? `缺少 ${missing.join(', ')}` : '全部命中');
  check('Wiki 已启用', repo.has_wiki === true, String(repo.has_wiki));

  const readme = await getJson(`https://api.github.com/repos/${OWNER}/${REPO}/readme`);
  const readmeText = Buffer.from(readme.content, 'base64').toString('utf8');
  const missingSections = REQUIRED_README.filter((s) => !readmeText.includes(s));
  check('README 结构完整', missingSections.length === 0, missingSections.length ? `缺少 ${missingSections.join(' | ')}` : '结构齐备');
  check('README 含双语关键词', /color blindness test/i.test(readmeText), '含 color blindness test');

  const releases = await getJson(`https://api.github.com/repos/${OWNER}/${REPO}/releases?per_page=1`);
  const latest = releases[0];
  const body = latest?.body ?? '';
  check('存在最新 Release', Boolean(latest), latest?.tag_name ?? '(无)');
  check('Release 说明含结构化小节', /###?\s/.test(body) && body.length > 200, `${body.length} 字符`);
  check('Release 说明含官网链接', body.includes('chroma.appti.cn'), '含官网');

  // Wiki 首次创建前，/wiki 与 /wiki/Home 都会 302 回仓库首页；只有真正存在页面时才渲染 wiki-body。
  const wikiUrl = `https://github.com/${OWNER}/${REPO}/wiki/Home`;
  const wikiRes = await request(wikiUrl, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0' } });
  const wikiHtml = await wikiRes.text();
  const wikiOk = wikiRes.status === 200 && wikiHtml.includes('wiki-body') && !wikiHtml.includes('Create the first page');
  check('Wiki 首页可达且有内容', wikiOk, `HTTP ${wikiRes.status}，最终 ${wikiRes.url}`);

  const pageUrl = `https://github.com/${OWNER}/${REPO}`;
  const html = await (await request(pageUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } })).text();
  const ogImage = html.match(/<meta[^>]+(?:property|name)="og:image"[^>]*content="([^"]+)"/)?.[1] ?? '';
  check('已配置自定义社交预览图', ogImage.includes('repository-images.githubusercontent.com'), ogImage || '(无)');
  const ogDesc = html.match(/<meta[^>]+(?:property|name)="og:description"[^>]*content="([^"]+)"/)?.[1] ?? '';
  check('页面 og:description 反映项目定位', /色盲|色弱|色觉/.test(ogDesc), ogDesc.slice(0, 120));

  const failed = checks.filter((c) => !c.ok);
  const report = { auditedAt: new Date().toISOString(), repo: `${OWNER}/${REPO}`, passed: checks.length - failed.length, total: checks.length, checks };
  fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'reports', 'github-seo.json'), JSON.stringify(report, null, 2), 'utf8');

  for (const c of checks) console.log(`${c.ok ? 'PASS' : 'FAIL'}  ${c.name}  ${c.detail}`);
  console.log(`\nGitHub SEO 审计：${report.passed}/${report.total} 通过`);
  if (failed.length > 0) process.exit(1);
}

main().catch((error) => {
  console.error(`审计失败：${error.message}`);
  process.exit(1);
});
