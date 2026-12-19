import { MetadataRoute } from 'next';

const siteUrl = 'https://obasi-vera.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
    },
  ];
}
