// lib/page-metadata.ts — 页面 Metadata 统一构造（canonical / Open Graph / Twitter 一次成型）
// chromacheck v1.19.0
import type { Metadata } from 'next';
import { getPageSeo } from './seo-pages';
import { SITE_URL } from './site';

const OG_IMAGE = {
  url: '/og-default.png',
  width: 1200,
  height: 630,
  alt: '色辨 ChromaCheck 在线色觉筛查',
};

/**
 * 由页面 SEO 注册表生成 Metadata，避免各页手写 canonical / OG 时口径漂移。
 * 未注册路径返回空对象（页面自行声明，或应加入 lib/seo-pages.ts）。
 */
export function pageMetadata(
  path: string,
  options: { type?: 'website' | 'article'; ogImageAlt?: string } = {},
): Metadata {
  const seo = getPageSeo(path);
  if (!seo) return {};
  const url = `${SITE_URL}${path}`;
  const ogTitle = `${seo.title} · 色辨 ChromaCheck`;
  const image = options.ogImageAlt ? { ...OG_IMAGE, alt: options.ogImageAlt } : OG_IMAGE;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: {
      type: options.type ?? 'website',
      title: ogTitle,
      description: seo.description,
      url,
      siteName: 'ChromaCheck',
      locale: 'zh_CN',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: seo.description,
      images: [image.url],
    },
  };
}
