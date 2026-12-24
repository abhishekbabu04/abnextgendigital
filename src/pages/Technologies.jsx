import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TECHS } from '../data/site.js';
import { Section, Heading, Art, Tags, CtaBand, PageBanner, useSeo } from '../components/UI.jsx';
import TechMarquee from '../components/TechMarquee.jsx';

const GRP = ['web', 'web', 'web', 'backend', 'backend', 'backend', 'backend', 'mobile', 'mobile', 'ai', 'ai', 'ai'];

export default function Technologies() {
  useSeo('Technologies', 'React, JavaScript, Tailwind, Node.js, MySQL, MongoDB, Redis, Kotlin, Flutter, LangChain, RAG and LLM APIs.');
  return (
    <>
      <PageBanner eyebrow="Technologies" title="Modern tools, chosen for your project." text="We never force every tool into every product. We pick what fits." crumbs={[[null, 'Technologies']]} />
      <Section><TechMarquee /></Section>
      <Section className="pt-0">
        <Heading eyebrow="Explore" title="Our technology expertise" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TECHS.map((t, i) => (
            <Link key={t.slug} to={`/technologies/${t.slug}`} className="reveal group flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition hover:-translate-y-1 hover:border-lime/60">
              <Art icon={t.icon} group={GRP[i]} className="h-32 w-full" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-1 font-bold">{t.title}</h3>
                <p className="mb-4 text-sm text-mute">{t.tagline}</p>
                <div className="mb-4"><Tags items={t.tools.slice(0, 3)} group={GRP[i]} /></div>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-lime">Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
