import { useParams } from 'react-router-dom';
import { SERVICES, GROUPS, PROCESS } from '../data/site.js';
import { SERVICE_DETAILS } from '../data/details.js';
import { GSTYLE } from '../data/theme.js';
import { Section, PageBanner, Img, Art, hasImg, Tags, CheckList, SideLinks, QuoteCard, CtaBand, Icon, MiniFaq, useSeo } from '../components/UI.jsx';
import NotFound from './NotFound.jsx';

export default function ServiceDetail() {
  const { slug } = useParams();
  const base = SERVICES.find((x) => x.slug === slug);
  useSeo(base ? base.title : 'Service not found', base && base.intro);
  if (!base) return <NotFound />;
  const s = { ...base, ...(SERVICE_DETAILS[slug] || {}) };
  const g = GROUPS.find((x) => x.id === s.group);
  const st = GSTYLE[s.group];
  const links = SERVICES.filter((x) => x.group === s.group).map((x) => [`/services/${x.slug}`, x.title]);
  const card = 'reveal rounded-xl border bg-panel p-6';
  const deep = s.deep || [];
  const i1 = `svc-${s.slug}`, i2 = `svc-${s.slug}-2`, i3 = `svc-${s.slug}-3`;
  const showThird = s.group === 'web' && hasImg(i3); // Web Development me 3, baaki me 1-2 images
  return (
    <>
      <PageBanner eyebrow={g.title} title={s.title} text={s.tagline} crumbs={[['/services', 'Services'], [null, s.title]]} bg={i1} group={s.group} />
      <Section className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <div className="space-y-12">
          <div className={`reveal overflow-hidden rounded-2xl border ${st.border}`}>
            {hasImg(i1) ? <Img name={i1} alt={s.title} className="aspect-[2/1] w-full" /> : <Art icon={s.icon} group={s.group} className="aspect-[2/1] w-full" />}
          </div>

          <div className="reveal">
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${st.bg}`}><Icon name={s.icon} className={`h-6 w-6 ${st.text}`} /></div>
            <h2 className="text-2xl font-bold">Overview</h2>
            <p className="mt-3 text-lg text-mute">{s.intro}</p>
          </div>

          {hasImg(i2) ? (
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div className="reveal"><h2 className="mb-3 text-2xl font-bold">What is it?</h2><p className="text-mute">{s.what}</p></div>
              <div className="reveal overflow-hidden rounded-xl border border-line"><Img name={i2} alt="" className="aspect-[8/5] w-full" /></div>
            </div>
          ) : (
            <div className="reveal"><h2 className="mb-3 text-2xl font-bold">What is it?</h2><p className="text-mute">{s.what}</p></div>
          )}

          {showThird ? (
            <div className="grid items-center gap-6 md:grid-cols-2">
              <div className="reveal overflow-hidden rounded-xl border border-line"><Img name={i3} alt="" className="aspect-[8/5] w-full" /></div>
              <div className="reveal"><h2 className="mb-3 text-2xl font-bold">Why it matters for your business</h2><p className="text-mute">{s.why}</p></div>
            </div>
          ) : (
            <div className="reveal"><h2 className="mb-3 text-2xl font-bold">Why it matters for your business</h2><p className="text-mute">{s.why}</p></div>
          )}

          {deep.length > 0 && (
            <div>
              <h2 className="reveal mb-5 text-2xl font-bold">How we approach it</h2>
              <div className="grid gap-4">
                {deep.map((d, i) => (
                  <div key={d.h} className="reveal flex gap-4 rounded-xl border border-line bg-panel p-5">
                    <span className={`font-mono text-sm ${st.text}`}>0{i + 1}</span>
                    <div><h3 className="font-bold">{d.h}</h3><p className="mt-1 text-mute">{d.p}</p></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <div className={`${card} ${st.border}`}><h2 className={`mb-4 text-xl font-bold ${st.text}`}>Advantages</h2><CheckList items={s.advantages} group={s.group} /></div>
            <div className={`${card} ${st.border}`}><h2 className={`mb-4 text-xl font-bold ${st.text}`}>What you get</h2><CheckList items={s.includes} group={s.group} /></div>
          </div>

          {s.forWhom && <div className={`${card} border-line`}><h2 className="mb-4 text-xl font-bold">Who is this for?</h2><CheckList items={s.forWhom} group={s.group} /></div>}

          <div className="reveal"><h2 className="mb-3 text-xl font-bold">Technologies we use</h2><Tags items={s.tech} group={s.group} /></div>

          <div className="reveal">
            <h2 className="mb-4 text-xl font-bold">How a project runs</h2>
            <ol className="grid gap-3 sm:grid-cols-2">
              {PROCESS.map(([t, d], i) => <li key={t} className="rounded-lg border border-line p-4"><span className={`font-mono text-xs ${st.text}`}>0{i + 1}</span><p className="font-bold">{t}</p><p className="text-sm text-mute">{d}</p></li>)}
            </ol>
          </div>

          {s.faqs && <MiniFaq items={s.faqs} />}
        </div>

        <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <SideLinks title={`Quick links: ${g.title}`} links={links} group={s.group} />
          <QuoteCard service={s.slug} />
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
