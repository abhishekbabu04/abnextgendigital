import { Link, useParams } from 'react-router-dom';
import { LEGAL, LEGAL_LINKS, LEGAL_UPDATED } from '../data/legal.js';
import { SITE } from '../data/site.js';
import { Section, PageBanner, SideLinks, useSeo } from '../components/UI.jsx';
import NotFound from './NotFound.jsx';

export default function Legal() {
  const { doc } = useParams();
  const d = LEGAL[doc];
  useSeo(d ? d.title : 'Page not found', d && d.intro);
  if (!d) return <NotFound />;
  return (
    <>
      <PageBanner eyebrow="Legal" title={d.title} text={`Last updated: ${LEGAL_UPDATED}`} crumbs={[[null, d.title]]} />
      <Section className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <article className="max-w-3xl">
          <p className="text-lg text-mute">{d.intro}</p>
          <div className="mt-8 space-y-8">
            {d.sections.map(([h, paras], i) => (
              <section key={h}>
                <h2 className="text-xl font-bold"><span className="mr-2 font-mono text-sm text-lime">{String(i + 1).padStart(2, '0')}</span>{h}</h2>
                <div className="mt-2 space-y-3 text-mute">{paras.map((p) => <p key={p}>{p}</p>)}</div>
              </section>
            ))}
          </div>
          <div className="mt-10 rounded-xl border border-line bg-panel p-6">
            <h2 className="text-lg font-bold">Contact</h2>
            <p className="mt-2 text-mute">{SITE.name}, {SITE.address}</p>
            <p className="text-mute">Email: <a className="text-lime hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p className="text-mute">Phone: <a className="text-lime hover:underline" href={`tel:+${SITE.whatsapp}`}>{SITE.phone}</a></p>
            <p className="mt-3 text-sm text-mute">See also: {LEGAL_LINKS.filter(([to]) => to !== `/${doc}`).map(([to, l], i) => <span key={to}>{i > 0 && ' · '}<Link to={to} className="text-lime hover:underline">{l}</Link></span>)}</p>
          </div>
        </article>
        <div className="lg:sticky lg:top-28 lg:self-start"><SideLinks title="Legal" links={LEGAL_LINKS} /></div>
      </Section>
    </>
  );
}
