// app/learn/page.tsx — 科普列表（服务端壳，metadata 由页面 SEO 注册表生成；内容见 LearnListContent）
// chromacheck v1.19.0
import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import { LearnListContent } from '@/components/learn/LearnListContent';
import { pageMetadata } from '@/lib/page-metadata';
import { pageBreadcrumbs } from '@/lib/seo-pages';

export const metadata: Metadata = pageMetadata('/learn');

export default function LearnPage() {
  return (
    <div id="learn-page" className="wrap stack" style={{ paddingBlock: 'var(--s-6)', gap: 'var(--s-5)' }}>
      <Breadcrumbs items={pageBreadcrumbs('/learn')} />
      <LearnListContent />
      <PageSchema path="/learn" />
    </div>
  );
}
