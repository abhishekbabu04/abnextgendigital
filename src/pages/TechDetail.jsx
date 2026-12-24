import { useParams } from 'react-router-dom';
import { TECHS } from '../data/site.js';
import { TECH_DETAILS } from '../data/details.js';
import { GSTYLE } from '../data/theme.js';
import { Section, PageBanner, Art, Tags, CheckList, SideLinks, QuoteCard, CtaBand, Icon, MiniFaq, useSeo } from '../components/UI.jsx';
import NotFound from './NotFound.jsx';

const GRP = { react: 'web', 'web-fundamentals': 'web', tailwind: 'web', nodejs: 'backend', mysql: 'backend', mongodb: 'backend', redis: 'backend', kotlin: 'mobile', flutter: 'mobile', langchain: 'ai', rag: 'ai', 'llm-apis': 'ai' };

export default function TechDetail() {
  const { slug } = useParams();
  const base = TECHS.find((x) => x.slug === slug);
  useSeo(base ? base.title : 'Technology not found', base && base.intro);
  if (!base) return <NotFound />;
  const t = { ...base, ...(TECH_DETAILS[slug] || {}) };
  const grp = GRP[slug] || 'tech';
  const st = GSTYLE[grp];
  const card = `reveal rounded-xl border bg-panel p-6 ${st.border}`;
  return (
    <>
      <PageBanner eyebrow="Technology" title={t.title} text={t.tagline} crumbs={[['/technologies', 'Technologies'], [null, t.title]]} group={grp} />
      <Section className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <div className="space-y-12">
          <div className={`reveal overflow-hidden rounded-2xl border ${st.border}`}><Art icon={t.icon} group={grp} className="aspect-[3/1] w-full" /></div>

          <div className="reveal">
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${st.bg}`}><Icon name={t.icon} className={`h-6 w-6 ${st.text}`} /></div>
            <h2 className="text-2xl font-bold">Overview</h2>
            <p className="mt-3 text-lg text-mute">{t.intro}</p>
          </div>

          {(t.sections || []).length > 0 && (
            <div className="grid gap-4">
              {t.sections.map((d, i) => (
                <div key={d.h} className="reveal flex gap-4 rounded-xl border border-line bg-panel p-5">
                  <span className={`font-mono text-sm ${st.text}`}>0{i + 1}</span>
                  <div><h2 className="text-lg font-bold">{d.h}</h2><p className="mt-1 text-mute">{d.p}</p></div>
                </div>
              ))}
            </div>
          )}

          <div className="reveal"><h2 className="mb-3 text-2xl font-bold">Why we use it</h2><p className="text-mute">{t.why}</p></div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className={card}><h2 className={`mb-4 text-xl font-bold ${st.text}`}>Solutions we deliver</h2><CheckList items={t.solutions} group={grp} /></div>
            {t.capabilities && <div className={card}><h2 className={`mb-4 text-xl font-bold ${st.text}`}>Key capabilities</h2><CheckList items={t.capabilities} group={grp} /></div>}
            {t.practices && <div className={card}><h2 className={`mb-4 text-xl font-bold ${st.text}`}>Best practices we follow</h2><CheckList items={t.practices} group={grp} /></div>}
            {t.useCases && <div className={card}><h2 className={`mb-4 text-xl font-bold ${st.text}`}>Where it fits</h2><CheckList items={t.useCases} group={grp} /></div>}
          </div>

          <div className="reveal"><h2 className="mb-3 text-xl font-bold">Tools and libraries</h2><Tags items={t.tools} group={grp} /></div>

          {t.faqs && <MiniFaq items={t.faqs} />}
        </div>
        <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <SideLinks title="Technologies" links={TECHS.map((x) => [`/technologies/${x.slug}`, x.title])} group={grp} />
          <QuoteCard />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
