import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '@/components/layout/content-page';
import { CASE_STUDIES } from '@/lib/editorial';
import { PROFILE_LINKS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Obasi Vera | Web Developer and Software Engineer in Nigeria',
  description:
    'Learn about Obasi Vera, a Nigeria-focused web developer, software engineer, writer, and founder of ZanoveTech and Hirelyze AI.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <ContentPage
      eyebrow="About Obasi Vera"
      title="A practical builder of websites, software, and digital products"
      intro="I’m Obasi Vera, a web developer, software engineer, and writer based in Abuja, Nigeria. I work from the user’s problem back to a clear, useful digital experience."
    >
      <p>
        My work includes business websites, web applications, product interfaces, and practical AI and automation solutions. I enjoy translating an early idea or a difficult business problem into something people can understand and use.
      </p>
      <p>
        I founded <Link href="/web-development-nigeria">ZanoveTech</Link>, a Nigeria-focused digital studio building websites, software, and digital products for businesses. I also founded and built <Link href="/hirelyze-ai">Hirelyze AI</Link>, an AI-powered resume optimization product.
      </p>
      <h2>How I approach the work</h2>
      <p>
        I care about clarity before complexity: make the offer understandable, make the interface easy to use, and make the next step obvious. My frontend work uses tools such as React, Next.js, TypeScript, and Tailwind CSS, chosen to fit the product and the team.
      </p>
      <h2>Selected project work</h2>
      <ul>
        {CASE_STUDIES.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`}>{project.name}</Link> — {project.summary}
          </li>
        ))}
      </ul>
      <h2>Writing and ideas</h2>
      <p>
        I write about frontend engineering, product thinking, websites, and building practical AI tools. Browse the <Link href="/writing">articles by Obasi Vera</Link> or <Link href="/">return to my portfolio</Link> to see more of my work.
      </p>
      <h2>Find me online</h2>
      <ul>
        {PROFILE_LINKS.map((profile) => (
          <li key={profile.url}>
            <a href={profile.url} target="_blank" rel="noopener noreferrer">{profile.label}</a>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
