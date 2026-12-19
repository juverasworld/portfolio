import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '@/components/layout/content-page';
import { CASE_STUDIES } from '@/lib/editorial';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = CASE_STUDIES.find(({ slug }) => slug === params.slug);
  if (!project) return { title: 'Project not found | Obasi Vera' };
  return {
    title: `${project.name} Project | Obasi Vera`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { type: 'article', title: `${project.name} Project | Obasi Vera`, description: project.summary },
  };
}

export default function ProjectPage({ params }: Props) {
  const project = CASE_STUDIES.find(({ slug }) => slug === params.slug);
  if (!project) return <ContentPage eyebrow="Project" title="Project not found" intro="This project page could not be found."><Link href="/">Return to Obasi Vera’s portfolio</Link></ContentPage>;
  return (
    <ContentPage eyebrow="Project writeup" title={project.title} intro={project.summary}>
      <p><strong>Role:</strong> {project.role}</p>
      <h2>What I worked on</h2>
      <ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
      <h2>Tools and technologies</h2>
      <p>{project.technologies.join(' · ')}</p>
      <p><a href={project.externalUrl} target="_blank" rel="noopener noreferrer">Visit {project.name}</a></p>
      <p>Learn more <Link href="/about">about Obasi Vera</Link>, explore <Link href="/web-development-nigeria">ZanoveTech services</Link>, or browse more <Link href="/projects/stakecut">project work</Link>.</p>
    </ContentPage>
  );
}
