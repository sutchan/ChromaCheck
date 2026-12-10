// components/seo/PageBreadcrumbs.tsx — 检测流程页的面包屑包装（统一容器宽度与上间距）
// chromacheck v1.19.0
import React from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import { pageBreadcrumbs } from '@/lib/seo-pages';

/**
 * 检测类页面由客户端运行器占满内容区，面包屑统一放在运行器上方的窄容器内。
 * 路径未在 lib/seo-pages.ts 注册时不渲染，避免出现不完整导航。
 */
export function PageBreadcrumbs({ path, maxWidth = 600 }: { path: string; maxWidth?: number }) {
  const items = pageBreadcrumbs(path);
  if (items.length === 0) return null;
  return (
    <div id="page-breadcrumbs" className="wrap" style={{ maxWidth, paddingTop: 'var(--s-5)', paddingBottom: 0 }}>
      <Breadcrumbs items={items} />
    </div>
  );
}
