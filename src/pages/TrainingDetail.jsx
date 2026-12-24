import { useParams } from 'react-router-dom';
import { Clock, MapPin, BarChart3 } from 'lucide-react';
import { PROGRAMS, TRACKS } from '../data/training.js';
import { GSTYLE } from '../data/theme.js';
import { Section, PageBanner, Art, Icon, CheckList, SideLinks, MiniFaq, Btn, CtaBand, useSeo } from '../components/UI.jsx';
import NotFound from './NotFound.jsx';

export default function TrainingDetail() {
  const { slug } = useParams();
  const p = PROGRAMS.find((x) => x.slug === slug);
  useSeo(p ? p.title : 'Program not found', p && p.intro);
  if (!p) return <NotFound />;
  const st = GSTYLE.training;
  const info = [[Clock, 'Duration', p.duration], [MapPin, 'Format', p.format], [BarChart3, 'Level', p.level]];
  const card = `reveal rounded-xl border bg-panel p-6 ${st.border}`;
  return (
    <>
      <PageBanner eyebrow="Training" title={p.title} text={p.tagline} crumbs={[['/training', 'Training'], [null, p.title]]} group="training" />
      <Section className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <div className="space-y-12">
          <div className={`reveal overflow-hidden rounded-2xl border ${st.border}`}><Art icon={p.icon} group="training" className="aspect-[3/1] w-full" /></div>

          <div className="reveal">
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${st.bg}`}><Icon name={p.icon} className={`h-6 w-6 ${st.text}`} /></div>
            <h2 className="text-2xl font-bold">About this program</h2>
            <p className="mt-3 text-lg text-mute">{p.intro}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {info.map(([I, l, v]) => (
              <div key={l} className="reveal rounded-xl border border-line bg-panel p-4">
                <p className={`flex items-center gap-2 font-mono text-xs uppercase ${st.text}`}><I className="h-4 w-4" />{l}</p>
                <p className="mt-1 text-sm">{v}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className={card}><h2 className={`mb-4 text-xl font-bold ${st.text}`}>Who is it for?</h2><CheckList items={p.forWhom} group="training" /></div>
            <div className={card}><h2 className={`mb-4 text-xl font-bold ${st.text}`}>What you will gain</h2><CheckList items={p.outcomes} group="training" /></div>
          </div>

          <div>
            <h2 className="reveal mb-2 text-2xl font-bold">Choose your track</h2>
            <p className="reveal mb-5 text-mute">You learn one track in depth. We help you choose after a short chat.</p>
            <div className="grid gap-4 md:grid-cols-2">
              {TRACKS.map((t, i) => {
                const gk = ['web', 'mobile', 'backend', 'ai'][i]; const g = GSTYLE[gk];
                return (
                  <div key={t.id} className={`reveal rounded-xl border bg-panel p-5 ${g.border}`}>
                    <h3 className={`mb-3 flex items-center gap-2 font-bold ${g.text}`}><Icon name={t.icon} className="h-5 w-5" />{t.title}</h3>
                    <CheckList items={t.modules} group={gk} />
                  </div>
                );
              })}
            </div>
          </div>

          <MiniFaq items={p.faqs} />
        </div>

        <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <SideLinks title="All training programs" links={PROGRAMS.map((x) => [`/training/${x.slug}`, x.title])} group="training" />
          <aside className="rounded-xl border border-cyan-500/40 bg-gradient-to-br from-cyan-500/10 via-panel to-sky-400/10 p-5">
            <h3 className="font-display font-bold">Interested in this program?</h3>
            <p className="mt-2 text-sm text-mute">Ask about batch dates, fees and how to join.</p>
            <div className="mt-4"><Btn to={`/training?program=${p.slug}#enquire`}>Enquire now</Btn></div>
          </aside>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
