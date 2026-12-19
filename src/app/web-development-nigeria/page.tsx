import type { Metadata } from 'next';
import Link from 'next/link';
import ContentPage from '@/components/layout/content-page';

export const metadata: Metadata = {
  title: 'Web Development in Nigeria | ZanoveTech, Founded by Obasi Vera',
  description:
    'Obasi Vera leads ZanoveTech, a Nigeria-focused digital studio building business websites, software, digital products, and practical AI and automation solutions.',
  alternates: { canonical: '/web-development-nigeria' },
};

export default function WebDevelopmentNigeriaPage() {
  return (
    <ContentPage
      eyebrow="ZanoveTech · Web Development in Nigeria"
      title="Websites and digital products built around your business"
      intro="I’m Obasi Vera, founder of ZanoveTech. We help businesses turn goals and operational problems into clear websites, useful software, and practical digital solutions."
    >
      <p>
        ZanoveTech is a Nigeria-focused digital studio for businesses that need a stronger digital presence or a product built around a real user need. The work can include a business website, a web application, a digital product, or a practical AI and automation solution.
      </p>
      <h2>What we build</h2>
      <ul>
        <li><strong>Business websites:</strong> clear service, company, and campaign pages that help people understand what you offer and how to take the next step.</li>
        <li><strong>Web applications and software:</strong> interfaces and product features designed around the way people need to work.</li>
        <li><strong>Digital products:</strong> user flows and responsive interfaces that take a product idea toward a working experience.</li>
        <li><strong>Practical AI and automation:</strong> focused integrations that support a defined task or workflow.</li>
      </ul>
      <h2>A clear process</h2>
      <p>
        We start by understanding the audience, the business goal, and the problem the project needs to solve. From there, we shape the content and experience, build the solution, and prepare it for launch. The exact scope depends on the project.
      </p>
      <h2>About the founder</h2>
      <p>
        Obasi Vera is a web developer, software engineer, and writer based in Abuja, Nigeria. His work combines frontend engineering with product thinking. Read more on the <Link href="/about">About Obasi Vera</Link> page or see <Link href="/projects/daba-school">selected project work</Link>.
      </p>
      <p>
        Visit <a href="https://zanovetech.vercel.app/" target="_blank" rel="noopener noreferrer">ZanoveTech</a> or view the <a href="https://zanovetech.vercel.app/founder" target="_blank" rel="noopener noreferrer">ZanoveTech founder profile</a> to learn more about the studio.
      </p>
    </ContentPage>
  );
}
