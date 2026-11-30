import Script from 'next/script';
import { Montserrat } from 'next/font/google'

import { Metadata } from 'next';

import './globals.css';
import Header from '@/components/layout/header';
import { Providers } from '@/lib/providers';
import Footer from '@/components/layout/footer';
import { faqSchema } from '@/components/sections/faq';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700'], // You can customize weights
  variable: '--font-montserrat',
})

const title = 'Obasi Vera | Web Developer, Product Builder & ZanoveTech Founder';
const description =
  'Obasi Vera is a Nigerian web developer and product builder who creates clear, useful websites and digital products for businesses and startups. Founder of ZanoveTech.';
const url = 'https://obasi-vera.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  applicationName: 'Obasi Vera',
  authors: [{ name: 'Obasi Vera', url }],
  keywords: [
    'Obasi Vera', 'Obasi Ifebuche Vera', 'Obasi Vera web developer',
    'Nigerian web developer', 'frontend developer Nigeria', 'React developer',
    'Next.js developer', 'website development for businesses',
    'AI-powered digital solutions', 'ZanoveTech',
  ],
  creator: 'Obasi Vera',
  publisher: 'Obasi Vera',
  alternates: { canonical: '/' },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  openGraph: {
    type: "website",
    url,
    title,
    description,
    siteName: 'Obasi Vera',
    images: [
      {
        url: '/images/1.jpg',
        alt: 'Obasi Vera, Nigerian web developer and founder of ZanoveTech',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: '@vera_ifebuche',
    images: '/images/1.jpg',
  },
  icons: {
    icon: "/images/logo.svg",
    shortcut: "/images/logo.svg",
    apple: "/images/logo.svg",
  },
};

const googleAnalyticsId = process.env.GOOGLE_ANALYTICS_ID;

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Obasi Vera',
  alternateName: ['Obasi Ifebuche Vera', 'Vera Obasi'],
  url,
  image: `${url}/images/1.jpg`,
  jobTitle: 'Web Developer and Product Builder',
  description,
  email: 'ifebucheveraobasi@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Abuja',
    addressCountry: 'NG',
  },
  worksFor: {
    '@type': 'Organization',
    '@id': 'https://zanovetech.vercel.app/#organization',
    name: 'ZanoveTech',
    url: 'https://zanovetech.vercel.app',
  },
  knowsAbout: [
    'Web development',
    'Frontend development',
    'React',
    'Next.js',
    'Product design',
    'User experience',
    'Artificial intelligence',
    'Digital products for businesses',
  ],
  sameAs: [
    'https://www.linkedin.com/in/obasivera',
    'https://github.com/juverasworld',
    'https://x.com/vera_ifebuche',
    'https://zanovetech.vercel.app',
  ],
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://zanovetech.vercel.app/#organization',
  name: 'ZanoveTech',
  url: 'https://zanovetech.vercel.app',
  description:
    'ZanoveTech helps businesses with modern websites, digital solutions, and practical AI integrations.',
  founder: { '@type': 'Person', name: 'Obasi Vera', url },
  sameAs: [url],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
    
      <body className={`${montserrat.className} bg-gray text-gray-600 antialiased`}>
        <Script
          id="obasi-vera-person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <Script
          id="zanovetech-organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          id="obasi-vera-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <Providers>
          <Header />
          <main className="flex min-h-screen w-full flex-col">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
