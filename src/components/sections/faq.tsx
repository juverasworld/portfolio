import Container from '@/components/layout/container';
import Typography from '@/components/general/typography';
import Tag from '@/components/data-display/tag';

const faqs = [
  {
    question: 'Who is Obasi Vera?',
    answer:
      'Obasi Vera is a Nigeria-focused web developer, software engineer, and writer. He founded ZanoveTech and built Hirelyze AI.',
  },
  {
    question: 'What does Obasi Vera do?',
    answer:
      'Obasi Vera builds business websites, software, digital products, and practical AI and automation solutions through his work as a web developer and software engineer.',
  },
  {
    question: 'What is ZanoveTech?',
    answer:
      'ZanoveTech is a Nigeria-focused digital studio founded by Obasi Vera. It builds business websites, software, digital products, and practical AI and automation solutions.',
  },
  {
    question: 'What is Hirelyze AI?',
    answer:
      'Hirelyze AI is an AI-powered resume optimization product founded and built by Obasi Vera.',
  },
  {
    question: 'Where is Obasi Vera based?',
    answer:
      'Obasi Vera is based in Abuja, Nigeria, and collaborates with teams and businesses online.',
  },
  {
    question: 'How can I contact Obasi Vera about a project?',
    answer:
      'Use the contact details and social links on this portfolio to get in touch with Obasi Vera about a website, product, or digital solution.',
  },
];

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function FaqSection() {
  return (
    <Container className="bg-gray-50" id="faq">
      <div className="flex flex-col items-center gap-4">
        <div className="self-center"><Tag label="FAQ" /></div>
        <Typography variant="h2" className="text-center">About Obasi Vera and ZanoveTech</Typography>
      </div>
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        {faqs.map(({ question, answer }) => (
          <article key={question}>
            <Typography variant="h3" className="mb-2">{question}</Typography>
            <Typography>{answer}</Typography>
          </article>
        ))}
      </div>
    </Container>
  );
}
