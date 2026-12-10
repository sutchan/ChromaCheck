// app/test/ishihara/[mode]/page.tsx — 石原氏测试页
// chromacheck v1.19.0
import React from 'react';
import { notFound } from 'next/navigation';
import { TestRunner } from '@/components/test/TestRunner';
import { PageBreadcrumbs } from '@/components/seo/PageBreadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import type { TestMode } from '@/lib/types';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-metadata';

export function generateStaticParams() {
  return [{ mode: 'quick' }, { mode: 'standard' }];
}

export async function generateMetadata({ params }: { params: Promise<{ mode: string }> }): Promise<Metadata> {
  const { mode } = await params;
  return pageMetadata(`/test/ishihara/${mode}`);
}

export default async function IshiharaTestPage({
  params,
  searchParams,
}: {
  params: Promise<{ mode: string }>;
  searchParams: Promise<{ scene?: string }>;
}) {
  const { mode } = await params;
  const { scene } = await searchParams;
  if (mode !== 'quick' && mode !== 'standard') notFound();
  const path = `/test/ishihara/${mode}`;
  return (
    <div id="ishihara-test-page">
      <PageBreadcrumbs path={path} />
      <TestRunner mode={mode as TestMode} scene={scene === 'driver' ? 'driver' : 'general'} />
      <PageSchema path={path} />
    </div>
  );
}
