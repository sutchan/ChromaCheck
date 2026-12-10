// app/test/signal/page.tsx — 信号灯辨识检测页
// chromacheck v1.19.0
import React from 'react';
import type { Metadata } from 'next';
import { SignalRunner } from '@/components/test/SignalRunner';
import { PageBreadcrumbs } from '@/components/seo/PageBreadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata: Metadata = pageMetadata('/test/signal');

export default function SignalTestPage() {
  return (
    <div id="signal-test-page">
      <PageBreadcrumbs path="/test/signal" />
      <SignalRunner />
      <PageSchema path="/test/signal" />
    </div>
  );
}
