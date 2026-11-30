import Image from 'next/image';

import VeraFullPose from '/public/images/2.jpg';
import Tag from '@/components/data-display/tag';
import Container from '@/components/layout/container';
import Typography from '@/components/general/typography';
import Link from '@/components/navigation/link';
import { EXTERNAL_LINKS } from '@/lib/data';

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
          <Typography variant="h3">Meet Obasi Vera: the builder behind ZanoveTech</Typography>
          <Typography>
            I&apos;m a business-minded web developer and product builder who cares about the person on the other side of the screen. I work across product design and development to turn business challenges into simple, useful digital experiences. My work spans responsive websites, web applications, user-focused interfaces, and practical AI integrations, with a focus on clarity, performance, accessibility, and outcomes that matter to people.
          </Typography>
          <Typography>
            I build with modern tools including React, Next.js, TypeScript, Tailwind CSS, and animation libraries. I enjoy joining the dots from an early product idea to a polished, working experience—and I keep learning as the web and its tools evolve.
          </Typography>
          <Typography>
            I believe a website should do more than look good: it should make the offer easy to understand, help visitors feel confident, and give them a clear next step. That product-first approach is part of how I lead{' '}
            <Link noCustomization externalLink withUnderline href="https://zanovetech.vercel.app">ZanoveTech</Link>, a digital solutions brand helping businesses move forward with web development, design, and practical AI.
          </Typography>
          <Typography>
            Outside the build, I like following early-stage products and sharing practical thoughts about websites, user experience, and growing a digital presence. Connect with me on{' '}
            <Link noCustomization externalLink withUnderline href={EXTERNAL_LINKS.LINKEDIN}>LinkedIn</Link>{' '}
            or explore my work on{' '}
            <Link noCustomization externalLink withUnderline href={EXTERNAL_LINKS.GITHUB}>GitHub</Link>.
          </Typography>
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
