import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '@/components/layout/content-page';
import { ARTICLES } from '@/lib/editorial';

export const metadata: Metadata = {
  title: 'Writing on Web Development and Digital Products | Obasi Vera',
  description: 'Practical articles by Obasi Vera on web development, product thinking, business websites, and building useful AI products.',
  alternates: { canonical: '/writing' },
};

export default function WritingPage() {
  return <ContentPage eyebrow="Writing by Obasi Vera" title="Notes on building useful digital products" intro="Practical ideas from my work in web development, product engineering, and AI.">
    <ul>{ARTICLES.map((article) => <li key={article.slug}><Link href={`/writing/${article.slug}`}>{article.title}</Link> — {article.summary}</li>)}</ul>
    <p>Learn more <Link href="/about">about Obasi Vera</Link> or explore <Link href="/web-development-nigeria">ZanoveTech</Link>.</p>
  </ContentPage>;
}
