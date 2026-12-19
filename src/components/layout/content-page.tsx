import Link from 'next/link';
import type { ReactNode } from 'react';

type ContentPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export default function ContentPage({ eyebrow, title, intro, children }: ContentPageProps) {
  return (
    <div className="min-h-screen bg-gray">
      <div className="mx-auto w-full max-w-5xl px-4 py-12 md:px-8 md:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-500">
          <Link href="/" className="underline underline-offset-4 hover:text-gray-900">Home</Link>
          <span aria-hidden="true"> / </span>
          <span>{eyebrow}</span>
        </nav>
        <header className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">{eyebrow}</p>
          <h1 className="mb-5 text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">{title}</h1>
          <p className="text-lg leading-8 text-gray-600">{intro}</p>
        </header>
        <div className="max-w-3xl space-y-5 text-base leading-8 text-gray-600 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_li]:ml-6 [&_li]:list-disc [&_strong]:font-semibold [&_strong]:text-gray-900 [&_a]:font-medium [&_a]:text-gray-900 [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
      </div>
    </div>
  );
}
