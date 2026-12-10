// app/learn/[slug]/page.tsx — 科普详情（服务端壳：metadata / 面包屑 / JSON-LD；正文见 ArticleContent）
// chromacheck v1.19.0
import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ARTICLES, getArticle } from '@/lib/learn-data';
import { JsonLd } from '@/components/seo/JsonLd';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { PageSchema } from '@/components/seo/PageSchema';
import { ArticleContent } from '@/components/learn/ArticleContent';

import { SITE_CONTENT_UPDATED, SITE_URL, SITE_UPDATED } from '@/lib/site';
import { pageMetadata } from '@/lib/page-metadata';
import { pageBreadcrumbs } from '@/lib/seo-pages';

const BASE = SITE_URL;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata(`/learn/${article.slug}`, {
    type: 'article',
    ogImageAlt: article.title,
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const path = `/learn/${article.slug}`;
  const pageUrl = `${BASE}${path}`;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    inLanguage: 'zh-CN',
    '@id': `${pageUrl}#article`,
    datePublished: SITE_UPDATED,
    dateModified: SITE_CONTENT_UPDATED,
    author: { '@id': `${SITE_URL}/#organization` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    articleSection: article.cat,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${pageUrl}#webpage` },
    publisher: { '@type': 'Organization', name: 'ChromaCheck' },
  };

  return (
    <>
      <ArticleContent
        article={article}
        topSlot={<Breadcrumbs items={pageBreadcrumbs(path)} />}
      />
      <PageSchema path={path} />
      <JsonLd data={articleLd} />
    </>
  );
}
