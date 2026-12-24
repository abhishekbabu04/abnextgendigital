import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import { SITE, PROJECTS } from '../data/site.js';
import { Heading, Section, Band, ProjectCard, PortfolioBand, useSeo } from '../components/UI.jsx';
import ContactForm from '../components/ContactForm.jsx';

export default function Contact() {
  useSeo('Contact us', 'Contact ABNextGen Digital about your website, app or AI project. See our portfolio.');
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 120);
  }, [hash]);
  const item = 'flex items-start gap-3 text-mute hover:text-lime';
  return (
    <>
      <h1 className="sr-only">Contact us</h1>
      <Section className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <Heading eyebrow="Contact us" title="Tell us about your project." text="We reply within one working day." />
          <div className="space-y-4">
            <p className="flex items-start gap-3 text-mute"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />{SITE.address}</p>
            <a className={item} href={`mailto:${SITE.email}`}><Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" /><span className="break-all">{SITE.email}</span></a>
            <a className={item} href={`tel:+${SITE.whatsapp}`}><Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />{SITE.phone}</a>
            <a className={item} href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />Chat on WhatsApp</a>
          </div>
        </div>
        <ContactForm type="contact" />
      </Section>

      <Band>
        <Section id="portfolio">
          <Heading eyebrow="Portfolio" title="Our work" text="A few projects built by us. More websites, apps and games are in the full portfolio." group="web" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{PROJECTS.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
          <div className="mt-10"><PortfolioBand /></div>
        </Section>
      </Band>
    </>
  );
}
