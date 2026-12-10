// app/test/page.tsx — 模式选择
// chromacheck v1.19.0
import React from 'react';
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import { TestSelectContent } from '@/components/test/TestSelectContent';
import { pageMetadata } from '@/lib/page-metadata';
import { pageBreadcrumbs } from '@/lib/seo-pages';

export const metadata: Metadata = pageMetadata('/test');

export default async function TestSelectPage({
  searchParams,
}: {
  searchParams: Promise<{ scene?: string }>;
}) {
  // Next.js 16 的 searchParams 为 Promise；驾驶场景入口 /test?scene=driver 需透传给模式卡片
  const { scene } = await searchParams;
  const driverScene = scene === 'driver';
  return (
    <div id="test-select-page" className="wrap stack" style={{ paddingBlock: 'var(--s-7)', gap: 'var(--s-5)' }}>
      <Breadcrumbs items={pageBreadcrumbs('/test')} />
      <TestSelectContent scene={driverScene ? 'driver' : 'general'} />
      <PageSchema path="/test" />
    </div>
  );
}
