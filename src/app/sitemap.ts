import { MetadataRoute } from 'next';
import { ARTICLES, CASE_STUDIES } from '@/lib/editorial';

const siteUrl = 'https://obasi-vera.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/about',
    '/web-development-nigeria',
    '/hirelyze-ai',
    '/writing',
    ...CASE_STUDIES.map(({ slug }) => `/projects/${slug}`),
    ...ARTICLES.map(({ slug }) => `/writing/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
