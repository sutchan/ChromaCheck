// app/test/advanced/page.tsx — 进阶联合检测页
// chromacheck v1.19.0
import React from 'react';
import type { Metadata } from 'next';
import { AdvancedRunner } from '@/components/test/AdvancedRunner';
import { PageBreadcrumbs } from '@/components/seo/PageBreadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = pageMetadata('/test/advanced');

export default async function AdvancedTestPage({
  searchParams,
}: {
  searchParams: Promise<{ scene?: string }>;
}) {
  // Next.js 16 的 searchParams 为 Promise，须 await 后读取，否则驾驶场景参数恒为 undefined
  const { scene } = await searchParams;
  return (
    <div id="advanced-test-page">
      <PageBreadcrumbs path="/test/advanced" />
      <AdvancedRunner scene={scene === 'driver' ? 'driver' : 'general'} />
      <PageSchema path="/test/advanced" />
    </div>
  );
}
