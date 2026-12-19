import Script from 'next/script';
import { faqSchema } from '@/components/sections/faq';
import HeroSection from '@/components/sections/hero';
import ContactSection from '@/components/sections/contact';
import AboutMeSection from '@/components/sections/about-me';
import SkillsSection from '@/components/sections/skills';
import ExperienceSection from '@/components/sections/experiences';
import TestimonialsSection from '@/components/sections/testimonials';
import WorkSection from '@/components/sections/work';
import FaqSection from '@/components/sections/faq';

export default function Home() {
  return (
    <>
      <Script
        id="obasi-vera-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection />
      <AboutMeSection />
      <SkillsSection />
      <WorkSection />
      <ExperienceSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
