// app/sitemap.ts — 站点地图（由 lib/seo-routes.ts 单一数据源派生）
// chromacheck v1.19.0
import type { MetadataRoute } from 'next';
import { SEO_LAST_MODIFIED, SEO_ROUTES } from '@/lib/seo-routes';
import { SITE_URL } from '@/lib/site';

/** URL → lastModified：页面在 PAGE_SEO 中声明 updated 时覆盖全站审阅日期 */
function lastModifiedMap(): Map<string, Date> {
  const map = new Map<string, Date>();
  for (const r of SEO_ROUTES) {
    map.set(r.path, r.updated ? new Date(`${r.updated}T00:00:00Z`) : SEO_LAST_MODIFIED);
  }
  return map;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastmods = lastModifiedMap();
  return SEO_ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: lastmods.get(r.path) ?? SEO_LAST_MODIFIED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
