// lib/seo-pages-articles.ts — 6 篇科普文章的关键词、元描述与页面数据
// chromacheck v1.19.0
// 文章正文见 lib/learn-data.ts；组装与查询见 lib/seo-pages.ts
import { ARTICLES } from './learn-data';
import type { PageSeo } from './seo-pages';

/** 每篇文章的关键词，避免六篇文章共用同一组词导致主题重叠 */
export const ARTICLE_KEYWORDS: Record<string, string[]> = {
  'what-is-color-blindness': ['色盲和色弱的区别', '视锥细胞', '色觉异常类型'],
  'ishihara-principle': ['石原氏色盲图原理', '伪同色', '色觉检测原理'],
  inheritance: ['色盲遗传', 'X 染色体隐性遗传', '色盲遗传规律'],
  'career-limits': ['色盲职业限制', '色盲能考驾照吗', '体检色觉要求'],
  'daily-tips': ['色弱日常技巧', '辨色辅助', '色盲生活建议'],
  'when-to-see-doctor': ['色觉异常就医', '色盲检查', '眼科就诊时机'],
};

/** 每篇文章的元描述：摘要偏短（<50 字），补齐检索意图与页面承诺，含各自主关键词 */
export const ARTICLE_DESCRIPTIONS: Record<string, string> = {
  'what-is-color-blindness':
    '色盲和色弱的区别到底在哪？从视锥细胞缺失与功能减弱讲起，说明三类色觉异常的表现、成因与生活影响，并给出自测与就医建议。',
  'ishihara-principle':
    '石原氏色盲图原理：同样大小与明暗的色点只靠色相差异构成数字，等亮度设计让色觉异常者难以辨认；文中拆解检测图构造与判读逻辑。',
  inheritance:
    '色盲遗传规律：红绿色觉异常属 X 染色体隐性遗传，男性患病率约为女性的 16 倍；一张图看懂携带者、子代概率与家族风险。',
  'career-limits':
    '色盲职业限制有哪些？梳理高考体检、驾驶证申领与飞行、航海、化工等行业的色觉要求，附官方文件依据与自查建议。',
  'daily-tips':
    '色弱日常技巧：从挑衣服到读图表，用标签、明度与位置替代色相，12 个可立即执行的方法帮你减少日常辨色困扰。',
  'when-to-see-doctor':
    '色觉异常就医时机：在线筛查只是第一步，若出现色觉突然变化、单眼差异或伴随视力下降等信号，建议尽快到眼科做专业检查。',
};

export const ARTICLE_PAGES: PageSeo[] = ARTICLES.map((a) => ({
  path: `/learn/${a.slug}`,
  title: a.title,
  description: ARTICLE_DESCRIPTIONS[a.slug] ?? a.excerpt,
  keywords: [...(ARTICLE_KEYWORDS[a.slug] ?? [a.cat]), a.cat, 'ChromaCheck'],
  primaryKeyword: ARTICLE_KEYWORDS[a.slug]?.[0] ?? a.title,
  summary: a.excerpt,
  changeFrequency: 'yearly',
  priority: 0.6,
  group: '科普文章',
  breadcrumb: ['色觉科普', a.title],
  schema: 'WebPage',
}));
