import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '@/components/layout/content-page';
import { ARTICLES } from '@/lib/editorial';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = ARTICLES.find(({ slug }) => slug === params.slug);
  if (!article) return { title: 'Article not found | Obasi Vera' };
  return {
    title: `${article.title} | Obasi Vera`,
    description: article.summary,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: { type: 'article', title: `${article.title} | Obasi Vera`, description: article.summary },
  };
}

export default function ArticlePage({ params }: Props) {
  const article = ARTICLES.find(({ slug }) => slug === params.slug);
  if (!article) return <ContentPage eyebrow="Writing" title="Article not found" intro="This article could not be found."><Link href="/writing">Browse articles by Obasi Vera</Link></ContentPage>;
  return <ContentPage eyebrow="Writing by Obasi Vera" title={article.title} intro={article.summary}>
    <article>
      {article.sections.map((section) => <section key={section.heading} className="mb-8">
        <h2>{section.heading}</h2>
        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </section>)}
    </article>
    <p>Explore more <Link href="/writing">articles by Obasi Vera</Link>, read <Link href="/about">about Obasi Vera</Link>, or learn about <Link href="/web-development-nigeria">ZanoveTech web development</Link>.</p>
  </ContentPage>;
}
