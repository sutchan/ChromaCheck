// components/seo/Breadcrumbs.tsx — 可见面包屑导航 + BreadcrumbList 结构化数据（SSR 简体）
// chromacheck v1.19.0
import React from 'react';
import Link from 'next/link';
import { JsonLd } from './JsonLd';
import { SITE_URL } from '@/lib/site';

export interface Crumb {
  name: string;
  /** 以 / 开头的站内路径 */
  path: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const last = items[items.length - 1];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${last.path}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };

  return (
    <>
      <nav id="breadcrumbs" className="breadcrumbs" aria-label="面包屑导航">
        <ol>
          {items.map((it, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={`${it.path}-${it.name}`}>
                {isLast ? (
                  <span aria-current="page">{it.name}</span>
                ) : (
                  <Link href={it.path}>{it.name}</Link>
                )}
                {isLast ? null : (
                  <span className="breadcrumbs-sep" aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={data} />
    </>
  );
}
