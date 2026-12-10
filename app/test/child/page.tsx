// app/test/child/page.tsx — 儿童模式检测页（图形识别，适合 5–10 岁；文案在 ChildFlow 内双语渲染）
// chromacheck v1.19.0
import React from 'react';
import type { Metadata } from 'next';
import { ChildFlow } from '@/components/test/ChildFlow';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import { pageMetadata } from '@/lib/page-metadata';
import { pageBreadcrumbs } from '@/lib/seo-pages';

export const metadata: Metadata = pageMetadata('/test/child', {
  ogImageAlt: 'ChromaCheck 儿童模式检测',
});

export default function ChildTestPage() {
  return (
    <div
      id="child-test-page"
      className="wrap stack"
      style={{ paddingBlock: 'var(--s-7)', gap: 'var(--s-5)', maxWidth: 760 }}
    >
      <Breadcrumbs items={pageBreadcrumbs('/test/child')} />
      <ChildFlow />
      <PageSchema path="/test/child" />
    </div>
  );
}
