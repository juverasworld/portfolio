import Image from 'next/image';

import VeraFullPose from '/public/images/2.jpg';
import Tag from '@/components/data-display/tag';
import Container from '@/components/layout/container';
import Typography from '@/components/general/typography';
import Link from '@/components/navigation/link';
import { PROFILE_LINKS } from '@/lib/data';

const AboutMeSection = () => {
  return (
    <Container className="bg-gray-50" id="about">
      <div className="self-center">
        <Tag label="About me" />
      </div>

      <div className="flex w-full flex-col justify-between gap-12 md:flex-row">
        <div className="flex justify-center md:order-first md:justify-end">
          <div className="relative h-[380px] w-[320px] md:h-[460px] md:w-[380px] lg:h-[520px] lg:w-[440px]">
            <Image
              src={VeraFullPose}
              alt="Obasi Vera, Nigerian web developer and product builder"
              className="absolute z-10 h-[360px] w-[280px] border-8 border-gray-50 max-md:left-5 md:right-0 md:top-0 md:h-[420px] md:w-[340px] lg:h-[480px] lg:w-[400px]"
              style={{ objectFit: 'cover' }}
            />
            <div className="absolute h-[360px] w-[320px] border-8 border-transparent bg-gray-200 max-md:top-5 md:bottom-0 md:left-0 md:h-[420px] md:w-[340px] lg:h-[480px] lg:w-[400px]"></div>
          </div>
        </div>

        <div className="flex max-w-xl flex-col gap-6">
          <Typography variant="h2">About Obasi Vera</Typography>
          <Typography>
            I&apos;m Obasi Vera, a Nigeria-focused web developer, software engineer, and writer. I turn ideas and business problems into useful digital products, from business websites and software to practical AI and automation solutions. I care about clear communication, thoughtful user experiences, and technology that helps people and businesses move forward.
          </Typography>
          <Typography>
            I founded <Link noCustomization externalLink withUnderline href="https://zanovetech.vercel.app/" rel="noopener noreferrer">ZanoveTech</Link>, a Nigeria-focused digital studio building business websites, software, digital products, and practical AI and automation solutions. I also founded and built <Link noCustomization externalLink withUnderline href="https://hirelyze-ai.vercel.app/" rel="noopener noreferrer">Hirelyze AI</Link>, an AI-powered resume optimization product.
          </Typography>
          <Typography>
            My approach is warm, practical, and product-minded: make the offer easy to understand, make the experience useful, and give people a clear next step. I work with modern web technologies including React, Next.js, TypeScript, and Tailwind CSS.
          </Typography>
          <Typography>
            Outside the build, I write and share ideas about technology, products, and building useful digital experiences. Find me online:
          </Typography>
          <div aria-label="Find Obasi Vera online" className="grid gap-3 sm:grid-cols-2">
            {PROFILE_LINKS.map(({ label, url }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-gray-200 px-4 py-3 font-medium text-gray-700 underline-offset-4 transition-colors hover:bg-gray-100 hover:text-gray-900 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
              >
                {label}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <Typography>A few quick details</Typography>
          <div className="flex flex-col gap-2 md:flex-row md:gap-6">
            <ul className="flex list-inside list-disc flex-col gap-2">
              <Typography component="li">B.Sci. in Economics</Typography>
              <Typography component="li">Founder of ZanoveTech</Typography>
            </ul>
            <ul className="flex list-inside list-disc flex-col gap-2">
              <Typography component="li">Product-first problem solver</Typography>
              <Typography component="li">Curious, lifelong learner</Typography>
            </ul>
          </div>
          <Typography>
            I&apos;m open to thoughtful collaborations and projects where technology can make a real difference. If you&apos;re building something useful, let&apos;s talk.
          </Typography>
        </div>
      </div>
    </Container>
  );
};

export default AboutMeSection;
