export type Article = {
  slug: string;
  title: string;
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const ARTICLES: Article[] = [
  {
    slug: 'what-a-business-website-needs-to-earn-trust',
    title: 'What a Business Website Needs to Earn Trust',
    summary:
      'A practical checklist for making a business website clear, useful, and easier for a new visitor to trust.',
    sections: [
      {
        heading: 'Make the offer clear quickly',
        paragraphs: [
          'A visitor should be able to tell what a business offers, who it helps, and what to do next without decoding vague slogans. Put the service and audience in plain language near the top of the page.',
          'Specific language helps people decide whether they are in the right place. It also gives search engines clearer context about what the page is for.',
        ],
      },
      {
        heading: 'Answer the questions people bring with them',
        paragraphs: [
          'Visitors want to know what happens after they make contact, what the work includes, and how to get started. Useful service details and a direct contact route reduce uncertainty more effectively than decorative claims.',
          'Use real project examples and explain the work that was done. If you do not have a verified result or client quote, leave it out instead of filling the gap with a guess.',
        ],
      },
      {
        heading: 'Give every page a clear next step',
        paragraphs: [
          'Each important page should have a natural next action, such as viewing a related project, learning about a service, or contacting the business. Keep the action specific to the visitor’s likely need.',
          'A website earns trust through clarity, useful detail, and consistency. Design supports that work when it makes the information easier to understand and use.',
        ],
      },
    ],
  },
  {
    slug: 'product-thinking-in-frontend-development',
    title: 'Product Thinking in Frontend Development',
    summary:
      'How frontend decisions can support a product goal, reduce user confusion, and make an interface easier to use.',
    sections: [
      {
        heading: 'Start with the user’s task',
        paragraphs: [
          'A frontend task is easier to shape when the user’s goal is clear. Before choosing a component or animation, identify what the person is trying to understand or complete on the screen.',
          'That question helps guide choices about layout, copy, interaction states, and what information needs to be visible first.',
        ],
      },
      {
        heading: 'Treat every state as part of the experience',
        paragraphs: [
          'A form is more than its default appearance. People also need helpful validation, clear loading feedback, understandable errors, and confirmation when an action succeeds.',
          'Designing these states early makes the product feel more predictable and gives engineering a clearer definition of done.',
        ],
      },
      {
        heading: 'Keep the implementation useful to the team',
        paragraphs: [
          'Reusable components are valuable when they make common patterns consistent and easier to maintain. Reuse should serve the product and the team; abstraction without a clear need can make simple changes harder.',
          'The best frontend work connects a real user need to a reliable implementation. That is the product mindset I bring to web applications and digital products.',
        ],
      },
    ],
  },
  {
    slug: 'building-hirelyze-ai-around-a-real-resume-problem',
    title: 'Building Hirelyze AI Around a Real Resume Problem',
    summary:
      'Why I built Hirelyze AI to help job seekers understand resume gaps and improve alignment with a role.',
    sections: [
      {
        heading: 'The problem behind the product',
        paragraphs: [
          'A resume can represent a person’s experience and still be difficult for a hiring system or recruiter to scan against a particular role. Job seekers need a clearer way to see where their resume may not match the language and requirements in a job description.',
          'That problem became the starting point for Hirelyze AI, an AI-powered resume optimization product I founded and built.',
        ],
      },
      {
        heading: 'Make feedback understandable and actionable',
        paragraphs: [
          'Hirelyze AI is designed to analyze a resume, surface missing or underrepresented keywords, and point out areas a job seeker can review. The goal is to make the feedback useful for a person deciding how to improve their application.',
          'A tool like this should support the job seeker’s judgment. It should help them see possible improvements while leaving the final decisions and truthful representation of their experience with them.',
        ],
      },
      {
        heading: 'Build around the outcome people care about',
        paragraphs: [
          'The product is about helping people present their experience more clearly for the roles they want. That means the interface needs to explain what the analysis means and what a user can do with it.',
          'Building Hirelyze AI is part of my wider work at the intersection of software, product development, and practical AI.',
        ],
      },
    ],
  },
];

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  role: string;
  contributions: string[];
  technologies: string[];
  externalUrl: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'stakecut',
    name: 'Stakecut',
    title: 'Frontend development for Stakecut',
    summary:
      'Stakecut is a social fintech platform for creators, vendors, and affiliates promoting digital products and earning commissions.',
    role: 'Frontend Developer',
    contributions: [
      'Built dashboards for affiliate and vendor workflows.',
      'Worked on landing pages and user flows for the platform.',
      'Used reusable interface patterns across the product experience.',
    ],
    technologies: ['Next.js', 'JavaScript', 'Tailwind CSS', 'Redux'],
    externalUrl: 'https://stakecut.com',
  },
  {
    slug: 'hirelyze-ai',
    name: 'Hirelyze AI',
    title: 'Building Hirelyze AI, an AI resume optimization product',
    summary:
      'Hirelyze AI helps job seekers review resumes for ATS alignment, spot missing keywords, and identify areas to improve.',
    role: 'Founder and Builder',
    contributions: [
      'Founded and built the AI-powered resume optimization product.',
      'Focused the product on resume analysis, keyword gaps, and practical improvement suggestions.',
      'Brought frontend engineering and AI product development together in one user-facing tool.',
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'AI integration', 'API integration'],
    externalUrl: 'https://hirelyze-ai.vercel.app/',
  },
  {
    slug: 'kudiplan',
    name: 'Kudiplan',
    title: 'Frontend work on Kudiplan personal finance tools',
    summary:
      'Kudiplan is a Nigerian personal finance and budgeting platform for managing income, expenses, savings goals, and bills.',
    role: 'Frontend Contributor',
    contributions: [
      'Contributed to the dashboard interface and onboarding flows.',
      'Worked on the platform’s core financial tracking features.',
      'Built with a frontend stack that included HTML, CSS, Tailwind CSS, Redux, and browser storage.',
    ],
    technologies: ['HTML', 'CSS', 'Tailwind CSS', 'Redux', 'Local storage'],
    externalUrl: 'https://moneyscheduler-wmmy.vercel.app/',
  },
  {
    slug: 'daba-school',
    name: 'Digital Abundance and Daba School',
    title: 'Frontend work across Digital Abundance and Daba School',
    summary:
      'Digital Abundance is the parent company behind Daba School, a financial education platform built around digital courses.',
    role: 'Frontend Developer',
    contributions: [
      'Managed and maintained the company website and web apps for Daba School.',
      'Built landing pages for campaigns and product launches.',
      'Worked with reusable React components and Storybook.',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Storybook'],
    externalUrl: 'https://daba.school/',
  },
];
