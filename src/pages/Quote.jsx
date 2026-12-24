import { useSearchParams } from 'react-router-dom';
import { SERVICES } from '../data/site.js';
import { Heading, Section, useSeo } from '../components/UI.jsx';
import ContactForm from '../components/ContactForm.jsx';

export default function Quote() {
  useSeo('Get a Quote', 'Request a quote for your website, app or AI project.');
  const [params] = useSearchParams();
  const svc = SERVICES.find((s) => s.slug === params.get('service'));
  return (
    <Section className="mx-auto max-w-2xl">
      <Heading eyebrow="Get a quote" title="Describe your project." text="Share what you can. Budget and timeline are optional. You will get a clear plan and price in writing." />
      <ContactForm type="quote" defaultService={svc ? svc.title : ''} />
    </Section>
  );
}
