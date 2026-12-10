// app/privacy/page.tsx — 隐私政策（服务端壳，metadata 由页面 SEO 注册表生成；内容见 PrivacyContent）
// chromacheck v1.19.0
import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import { PrivacyContent } from '@/components/privacy/PrivacyContent';
import { pageMetadata } from '@/lib/page-metadata';
import { pageBreadcrumbs } from '@/lib/seo-pages';

export const metadata: Metadata = pageMetadata('/privacy');

export default function PrivacyPage() {
  return (
    <div id="privacy-page" className="wrap stack" style={{ paddingBlock: 'var(--s-6)', gap: 'var(--s-5)' }}>
      <Breadcrumbs items={pageBreadcrumbs('/privacy')} />
      <PrivacyContent />
      <PageSchema path="/privacy" />
    </div>
  );
}
