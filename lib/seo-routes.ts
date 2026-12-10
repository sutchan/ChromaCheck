// lib/seo-routes.ts — 可索引路由派生层（sitemap / llms.txt / llms-full.txt 共用）
// chromacheck v1.19.0
// 页面标题、描述、关键词与面包屑的单一来源见 lib/seo-pages.ts
import { PAGE_SEO, type RouteGroup } from './seo-pages';
import { SITE_CONTENT_UPDATED, SITE_URL } from './site';

export type { RouteGroup };

export interface SeoRoute {
  /** 以 / 开头的站内路径；根为 '/' */
  path: string;
  title: string;
  /** 供 llms.txt 引用的一句话摘要（简体，SSR 默认语言，SPEC §8.5） */
  summary: string;
  changeFrequency: 'monthly' | 'yearly';
  priority: number;
  group: RouteGroup;
  /** 次要页面：llms.txt 主索引不列，仅进 ## Optional */
  optional?: boolean;
  /** 页面内容更新日期（ISO）；缺省时 sitemap 回退 SEO_LAST_MODIFIED */
  updated?: string;
}

/** 全部可索引路由（私有页 /result/、/history/、/test/batch/ 与 /offline 不在表内） */
export const SEO_ROUTES: SeoRoute[] = PAGE_SEO.map((p) => ({
  path: p.path,
  title: p.title,
  summary: p.summary,
  changeFrequency: p.changeFrequency,
  priority: p.priority,
  group: p.group,
  optional: p.optional,
  updated: p.updated,
}));

export const INDEXABLE_URLS: string[] = SEO_ROUTES.map((r) => `${SITE_URL}${r.path}`);

/** sitemap 的 lastModified：内容审阅日期，不是构建时间（避免每次部署全站 lastmod 变动） */
export const SEO_LAST_MODIFIED = new Date(`${SITE_CONTENT_UPDATED}T00:00:00Z`);

/** 机器可读的站点事实；llms.txt 与首页「关键事实」共用，避免多处口径漂移 */
export const SITE_FACTS: string[] = [
  '题库实况：石原氏标准版为 38 张消失型数字图（另含演示题），快速版取其 10 题；未实现真正的变形、隐藏双数字或分类题型。',
  '判读边界：本工具仅提示色觉异常倾向与程度，不能可靠区分红色觉 / 绿色觉 / 蓝黄色觉异常类型，也不能区分「色盲」与「色弱」；异常类型字段在无转换/分类题命中时输出未分型（null）。',
  '色盲是某类视锥细胞缺失，色弱是该类细胞功能减弱；先天性红绿色觉异常多为 X 染色体连锁隐性遗传，男性更常见。',
  '隐私：答题记录与判读结果默认仅存于用户本机浏览器（localStorage），不上传服务器，可随时查看、导出或删除，最多保留最近 30 次；仅以 GA4 匿名统计页面浏览。',
  '医学免责声明：在线筛查结果仅供初筛参考，不能替代专业眼科诊断；入学、入职与驾照等正式体检须由指定机构完成。',
  '界面语言：默认简体中文，其次繁体中文（台湾用语），再次英语；SSR metadata 与结构化数据恒以简体中文输出（SPEC §8.5）。',
];

/** 显式放行的生成式引擎抓取器（robots.txt 策略声明，默认对所有 UA 放行） */
export const AI_CRAWLERS: string[] = [
  'GPTBot',
  'OAI-SearchBot',
  'CCBot',
  'ClaudeBot',
  'Claude-Web',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
];
