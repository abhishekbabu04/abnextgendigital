import { PROCESS } from '../data/site.js';
import { Section, Band, Heading, Pricing, Faq, CtaBand, PageBanner, useSeo } from '../components/UI.jsx';

export default function PricingPage() {
  useSeo('Pricing and FAQ', 'Projects start from ₹4,999. See how pricing works and read common questions.');
  return (
    <>
      <PageBanner eyebrow="Pricing" title="Clear pricing, no surprises." text="You get the final price in writing before any work starts." crumbs={[[null, 'Pricing']]} />
      <Pricing />
      <Band>
        <Section>
          <Heading eyebrow="Process" title="How a project runs" />
          <ol className="grid gap-4 md:grid-cols-3">
            {PROCESS.map(([t, d], i) => (
              <li key={t} className="reveal rounded-xl border border-line bg-ink p-5">
                <span className="font-mono text-xs text-lime">0{i + 1}</span>
                <h3 className="mt-2 font-bold">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p>
              </li>
            ))}
          </ol>
        </Section>
      </Band>
      <Faq />
      <CtaBand />
    </>
  );
}
