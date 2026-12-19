import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '@/components/layout/content-page';

export const metadata: Metadata = {
  title: 'Hirelyze AI | Resume Optimization Product by Obasi Vera',
  description:
    'Hirelyze AI is an AI-powered resume optimization product founded and built by Obasi Vera to help job seekers review ATS alignment and improve their resumes.',
  alternates: { canonical: '/hirelyze-ai' },
};

export default function HirelyzeAiPage() {
  return (
    <ContentPage
      eyebrow="Product · Hirelyze AI"
      title="Resume feedback that helps job seekers see what to improve"
      intro="Hirelyze AI is an AI-powered resume optimization product founded and built by Obasi Vera. It helps job seekers review their resumes for ATS alignment and find areas to improve."
    >
      <p>
        A resume may describe someone’s experience well and still miss language that matters for a specific role. Hirelyze AI gives job seekers a way to review their resume, spot missing or underrepresented keywords, and understand possible weaknesses before applying.
      </p>
      <h2>What the product helps with</h2>
      <ul>
        <li>Reviewing a resume for applicant tracking system alignment.</li>
        <li>Surfacing keywords that may be missing from the resume.</li>
        <li>Identifying areas a job seeker can review and improve.</li>
        <li>Turning analysis into suggestions that are easier to act on.</li>
      </ul>
      <p>
        Hirelyze AI is intended to support a job seeker’s own judgment. Applicants should keep their resumes accurate and make their own decisions about what to change.
      </p>
      <h2>Built by Obasi Vera</h2>
      <p>
        I built Hirelyze AI as part of my work across frontend engineering, software, and practical AI products. Read the <Link href="/projects/hirelyze-ai">Hirelyze AI project writeup</Link>, or learn more <Link href="/about">about Obasi Vera</Link> and <Link href="/web-development-nigeria">ZanoveTech</Link>.
      </p>
      <p>
        <a href="https://hirelyze-ai.vercel.app/" target="_blank" rel="noopener noreferrer">Visit Hirelyze AI</a>
      </p>
    </ContentPage>
  );
}
