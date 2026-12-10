// app/page.tsx — 首页
// chromacheck v1.19.0
import React from 'react';
import type { Metadata } from 'next';
import { CvdSimulator } from '@/components/home/CvdSimulator';
import { HomeFaq } from '@/components/home/HomeFaq';
import { HomeContent } from '@/components/home/HomeContent';
import { FaqSchema } from '@/components/seo/FaqSchema';
import { PageSchema } from '@/components/seo/PageSchema';
import { SITE_FACTS } from '@/lib/seo-routes';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = {
  ...pageMetadata('/'),
  // 首页使用绝对标题，避免模板后缀重复品牌词
  title: { absolute: '在线色觉筛查与色盲色弱自测 · 色辨 ChromaCheck' },
};

export default function HomePage() {
  return (
    <div className="stack" id="home-page" style={{ gap: 'var(--s-8)', paddingBlock: 'var(--s-7)' }}>
      {/* 双语内容：Hero + 特性 + 流程 */}
      <HomeContent />

      {/* 色觉模拟 */}
      <section id="home-cvd-simulator" className="wrap">
        <CvdSimulator />
      </section>

      {/* 关键事实：SSR 简体静态文本，供搜索引擎与生成式引擎直接引用（与 /llms.txt 同源） */}
      <section id="home-site-facts" className="wrap" aria-labelledby="site-facts-title">
        <h2 id="site-facts-title" style={{ fontSize: '1.25rem', marginBottom: 'var(--s-3)' }}>关于本站的关键事实</h2>
        <ul style={{ lineHeight: 1.8, paddingLeft: '1.25rem' }}>
          {SITE_FACTS.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </section>

      {/* 常见问题：视觉手风琴为客户端组件，FAQPage 结构化数据由服务端输出 */}
      <HomeFaq />

      <PageSchema path="/" />
      <FaqSchema />
    </div>
  );
}
