// components/seo/FaqSchema.tsx — 首页 FAQPage 结构化数据（服务端渲染，确保不执行 JS 的抓取器也能读到）
// chromacheck v1.19.0
import React from 'react';
import { JsonLd } from './JsonLd';
import { ZH_FAQ } from '@/lib/i18n/zh-faq';

const QA_INDEXES = Array.from({ length: 12 }, (_, i) => i + 1);

/**
 * SPEC §8.7：结构化数据恒为简体中文，不随客户端界面语言切换（SEO / GEO 口径稳定）。
 * 由服务端组件输出，避免 FAQPage 只存在于客户端渲染结果中。
 */
export function FaqSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://chroma.appti.cn/#faq',
    mainEntity: QA_INDEXES.map((n) => ({
      '@type': 'Question',
      name: ZH_FAQ[`faq.q${n}` as keyof typeof ZH_FAQ],
      acceptedAnswer: {
        '@type': 'Answer',
        text: ZH_FAQ[`faq.a${n}` as keyof typeof ZH_FAQ],
      },
    })),
  };
  return <JsonLd data={data} />;
}
