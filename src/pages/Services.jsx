import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { GROUPS, SERVICES } from '../data/site.js';
import { Section, ServiceCard, CtaBand, PageBanner, Heading, useSeo } from '../components/UI.jsx';

export default function Services() {
  useSeo('Services', 'Web development, Android (Kotlin) and Flutter apps, backend, AI chatbots, RAG, AI agents, UI/UX, SEO and support.');
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 80);
  }, [hash]);
  return (
    <>
      <PageBanner eyebrow="Our services" title="Everything from the first screen to the AI behind it." text="Choose one service or combine them in a single product." crumbs={[[null, 'Services']]} />
      {GROUPS.map((g) => (
        <Section key={g.id} id={g.id} className="border-b border-line">
          <Heading eyebrow={g.title} title={g.blurb} group={g.id} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.filter((s) => s.group === g.id).map((s) => <ServiceCard key={s.slug} s={s} />)}
          </div>
        </Section>
      ))}
      <CtaBand />
    </>
  );
}
