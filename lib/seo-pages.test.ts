// lib/seo-pages.test.ts — 页面 SEO 注册表不变量（唯一性、长度、覆盖、面包屑）
// chromacheck v1.19.0
import { describe, it, expect } from 'vitest';
import { PAGE_SEO, TEST_MODE_PAGES, getPageSeo, pageBreadcrumbs } from './seo-pages';
import { SEO_ROUTES } from './seo-routes';
import { ARTICLES } from './learn-data';

describe('页面 SEO 注册表', () => {
  it('路径唯一且全部以 / 开头', () => {
    const paths = PAGE_SEO.map((p) => p.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const p of paths) expect(p.startsWith('/')).toBe(true);
  });

  it('标题与主关键词全局唯一，避免页面间互相蚕食', () => {
    const titles = PAGE_SEO.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
    const primary = PAGE_SEO.map((p) => p.primaryKeyword);
    expect(new Set(primary).size).toBe(primary.length);
  });

  it('元描述长度 50–160 字，静态页包含主关键词，文章页至少命中一个关键词', () => {
    for (const p of PAGE_SEO) {
      expect(p.description.length, p.path).toBeGreaterThanOrEqual(50);
      expect(p.description.length, p.path).toBeLessThanOrEqual(160);
      if (p.group === '科普文章') {
        expect(p.keywords.some((k) => p.description.includes(k)), p.path).toBe(true);
      } else {
        expect(p.description, p.path).toContain(p.primaryKeyword);
      }
    }
  });

  it('每页配置 3–5 个关键词，且均不含空项', () => {
    for (const p of PAGE_SEO) {
      expect(p.keywords.length, p.path).toBeGreaterThanOrEqual(3);
      expect(p.keywords.length, p.path).toBeLessThanOrEqual(5);
      for (const k of p.keywords) expect(k.trim().length, p.path).toBeGreaterThan(0);
    }
  });

  it('sitemap 路由与页面 SEO 注册表一一对应', () => {
    expect(SEO_ROUTES.map((r) => r.path).sort()).toEqual(PAGE_SEO.map((p) => p.path).sort());
  });

  it('六篇科普文章全部注册，且面包屑末项为文章标题', () => {
    for (const a of ARTICLES) {
      const seo = getPageSeo(`/learn/${a.slug}`);
      expect(seo, a.slug).toBeDefined();
      expect(seo?.title).toBe(a.title);
      expect(seo?.breadcrumb?.[seo.breadcrumb.length - 1]).toBe(a.title);
    }
  });

  it('集合页使用 CollectionPage，详情与工具页使用 WebPage', () => {
    expect(getPageSeo('/test')?.schema).toBe('CollectionPage');
    expect(getPageSeo('/learn')?.schema).toBe('CollectionPage');
    expect(getPageSeo('/')?.schema).toBe('WebPage');
    expect(getPageSeo('/test/ishihara/quick')?.schema).toBe('WebPage');
  });

  it('检测模式页共 7 个，且 /test/child 标记为 optional', () => {
    expect(TEST_MODE_PAGES.length).toBe(7);
    expect(getPageSeo('/test/child')?.optional).toBe(true);
  });
});

describe('面包屑派生', () => {
  it('首页仅含自身条目', () => {
    expect(pageBreadcrumbs('/')).toEqual([{ name: '首页', path: '/' }]);
  });

  it('检测模式页为「首页 / 选择检测模式 / 当前页」三级', () => {
    expect(pageBreadcrumbs('/test/ishihara/standard')).toEqual([
      { name: '首页', path: '/' },
      { name: '选择检测模式', path: '/test' },
      { name: '石原氏标准版', path: '/test/ishihara/standard' },
    ]);
  });

  it('文章页上级指向科普列表，末项为文章页路径', () => {
    const items = pageBreadcrumbs('/learn/inheritance');
    expect(items[1]).toEqual({ name: '色觉科普', path: '/learn' });
    expect(items[items.length - 1].path).toBe('/learn/inheritance');
  });

  it('未注册路径返回空数组（不渲染残缺导航）', () => {
    expect(pageBreadcrumbs('/result/abc')).toEqual([]);
  });
});
