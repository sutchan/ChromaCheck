// lib/seo-pages.ts — 页面级 SEO / GEO 装配层（类型、聚合、查询、面包屑派生）
// chromacheck v1.19.0
// 静态页数据见 lib/seo-pages-static.ts，文章页数据见 lib/seo-pages-articles.ts
import { ARTICLE_PAGES } from './seo-pages-articles';
import { STATIC_PAGES } from './seo-pages-static';

export type RouteGroup = '主要页面' | '检测模式' | '科普文章';

/** 页面级结构化数据主类型（站点级 WebSite / Organization / WebApplication 见 app/layout.tsx） */
export type PageSchemaType = 'WebPage' | 'CollectionPage';

export interface PageSeo {
  /** 以 / 开头的站内路径 */
  path: string;
  /** 不含站点后缀的标题；root layout 模板补「 · 色辨 ChromaCheck」 */
  title: string;
  /** 元描述，55–155 字，含主关键词与差异化信息 */
  description: string;
  keywords: string[];
  /** 本页唯一主关键词，用于避免页面间关键词互相蚕食 */
  primaryKeyword: string;
  /** 供 llms.txt 引用的一句话摘要 */
  summary: string;
  changeFrequency: 'monthly' | 'yearly';
  priority: number;
  group: RouteGroup;
  /** 次要页面：llms.txt 主索引不列，仅进 ## Optional */
  optional?: boolean;
  /** 可见面包屑（不含「首页」） */
  breadcrumb?: string[];
  schema: PageSchemaType;
  /** 内容最后更新（ISO 日期）；缺省回退 SITE_CONTENT_UPDATED */
  updated?: string;
}

/** 全部可索引页面（私有页 /result/、/history/、/test/batch/ 与 /offline 不在表内） */
export const PAGE_SEO: PageSeo[] = [...STATIC_PAGES, ...ARTICLE_PAGES];

export { STATIC_PAGES, ARTICLE_PAGES };

const BY_PATH = new Map(PAGE_SEO.map((p) => [p.path, p]));

export function getPageSeo(path: string): PageSeo | undefined {
  return BY_PATH.get(path);
}

/** 测试模式页在 llms.txt / 面包屑中的展示名 */
export const TEST_MODE_PAGES = STATIC_PAGES.filter((p) => p.group === '检测模式');

export interface SeoCrumb {
  name: string;
  path: string;
}

/**
 * 由 PAGE_SEO 派生可见面包屑（含「首页」），保证导航路径与结构化数据一致。
 * 二级栏目的上级路径按 group 推断：检测模式 → /test，科普文章 → /learn。
 */
export function pageBreadcrumbs(path: string): SeoCrumb[] {
  const seo = getPageSeo(path);
  if (!seo) return [];
  const items: SeoCrumb[] = [{ name: '首页', path: '/' }];
  const crumbs = seo.breadcrumb ?? [];
  if (crumbs.length === 0) return items;
  const parentPath = seo.group === '检测模式' ? '/test' : seo.group === '科普文章' ? '/learn' : null;
  if (crumbs.length > 1 && parentPath) {
    items.push({ name: crumbs[0], path: parentPath });
  }
  items.push({ name: crumbs[crumbs.length - 1], path });
  return items;
}
