// app/test/path-tracking/[mode]/page.tsx — 路径追踪测试页
// chromacheck v1.19.0
import React from 'react';
import { notFound } from 'next/navigation';
import { PathTrackingRunner } from '@/components/test/PathTrackingRunner';
import { PageBreadcrumbs } from '@/components/seo/PageBreadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import type { TestMode } from '@/lib/types';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export function generateStaticParams() {
  return [{ mode: 'standard' }];
}

export async function generateMetadata({ params }: { params: Promise<{ mode: string }> }): Promise<Metadata> {
  await params;
  // 仅预生成 standard；quick 为同内容动态变体，canonical 统一指向 standard 避免重复内容
  return pageMetadata('/test/path-tracking/standard');
}

export default async function PathTrackingTestPage({ params }: { params: Promise<{ mode: string }> }) {
  const { mode } = await params;
  if (mode !== 'quick' && mode !== 'standard') notFound();
  return (
    <div id="path-test-page">
      <PageBreadcrumbs path="/test/path-tracking/standard" />
      <PathTrackingRunner mode={mode as TestMode} />
      <PageSchema path="/test/path-tracking/standard" />
    </div>
  );
}
