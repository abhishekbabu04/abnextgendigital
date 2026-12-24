import { Check } from 'lucide-react';
import { SITE } from '../data/site.js';
import { Section, Band, Heading, PageBanner, CheckList, Tags, useSeo } from '../components/UI.jsx';
import ContactForm from '../components/ContactForm.jsx';

const CULTURE = [
  ['Learn by building', 'We work on real projects, so you learn tools and practices that companies actually use.', 'border-sky-400/40', 'text-sky-600'],
  ['Clear and honest', 'Clear goals, honest feedback and no unnecessary meetings.', 'border-amber-400/40', 'text-amber-700'],
  ['Quality first', 'Clean code, careful testing and attention to detail in every task.', 'border-violet-400/40', 'text-violet-600'],
  ['Room to grow', 'Take on more responsibility as your skills grow, from small tasks to full features.', 'border-rose-400/40', 'text-rose-600'],
];
const AREAS = ['Frontend (React)', 'Backend (Node.js)', 'Android (Kotlin)', 'Flutter', 'AI / LLM and RAG', 'UI/UX Design', 'Internship'];

export default function Career() {
  useSeo('Career', 'Work with ABNextGen Digital as a collaborator or intern in web, mobile, backend, AI or design.');
  return (
    <>
      <PageBanner eyebrow="Career" title="Build real products with us." text="ABNextGen Digital welcomes developers, designers and interns who like to learn and ship quality work." crumbs={[[null, 'Career']]} />

      <Section>
        <Heading eyebrow="Work culture" title="How we like to work" text="We are a small studio, so everyone’s work is visible and valued." />
        <div className="grid gap-5 md:grid-cols-2">
          {CULTURE.map(([t, d, b, c]) => (
            <div key={t} className={`reveal rounded-xl border bg-panel p-6 ${b}`}><h3 className={`mb-2 text-lg font-bold ${c}`}>{t}</h3><p className="text-mute">{d}</p></div>
          ))}
        </div>
      </Section>

      <Band>
        <Section className="grid gap-10 md:grid-cols-2">
          <div>
            <Heading eyebrow="Areas" title="Where we collaborate" text="There are no fixed openings listed right now. If your skills match one of these areas, send us your profile." />
            <div className="reveal"><Tags items={AREAS} /></div>
          </div>
          <div>
            <Heading eyebrow="What we look for" title="Good fit checklist" />
            <div className="reveal"><CheckList items={['Strong basics in your chosen area', 'Curiosity and willingness to learn', 'A portfolio, GitHub or sample project', 'Clear communication and reliability', 'Care for clean, tested work']} /></div>
          </div>
        </Section>
      </Band>

      <Section className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
        <div>
          <Heading eyebrow="Apply" title="Send us your profile" text="Tell us about your skills and what you want to work on. We will get back to you if there is a match." />
          <ul className="reveal space-y-2 text-sm text-mute">
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-lime" />Email: <a className="text-fog hover:text-lime" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-lime" />WhatsApp: <a className="text-fog hover:text-lime" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">{SITE.phone}</a></li>
          </ul>
        </div>
        <ContactForm type="career" />
      </Section>
    </>
  );
}
