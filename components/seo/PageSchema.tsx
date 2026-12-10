// components/seo/PageSchema.tsx — 页面级 WebPage / CollectionPage 结构化数据（SSR 简体）
// chromacheck v1.19.0
import React from 'react';
import { JsonLd } from './JsonLd';
import { ARTICLES } from '@/lib/learn-data';
import { getPageSeo } from '@/lib/seo-pages';
import { TEST_MODE_PAGES } from '@/lib/seo-pages';
import { SITE_URL } from '@/lib/site';

interface ListItem {
  name: string;
  url: string;
}

/** 集合页的条目清单：/test 为检测模式，/learn 为科普文章；其余页面为空 */
function collectionItems(path: string): ListItem[] {
  if (path === '/test') {
    return TEST_MODE_PAGES.map((p) => ({ name: p.title, url: `${SITE_URL}${p.path}` }));
  }
  if (path === '/learn') {
    return ARTICLES.map((a) => ({ name: a.title, url: `${SITE_URL}/learn/${a.slug}` }));
  }
  return [];
}

export function PageSchema({ path }: { path: string }) {
  const seo = getPageSeo(path);
  if (!seo) return null;
  const url = `${SITE_URL}${path}`;
  const items = collectionItems(path);

  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': seo.schema,
    '@id': `${url}#webpage`,
    url,
    name: seo.title,
    description: seo.description,
    inLanguage: 'zh-CN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@type': 'Thing', name: seo.primaryKeyword },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE_URL}/og-default.png` },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    ...(items.length
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: items.length,
            itemListElement: items.map((it, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: it.name,
              url: it.url,
            })),
          },
        }
      : {}),
  };

  return <JsonLd data={data} />;
}
