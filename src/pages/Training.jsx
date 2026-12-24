import { useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { PROGRAMS, TRACKS } from '../data/training.js';
import { GSTYLE } from '../data/theme.js';
import { Section, Band, Heading, Icon, Art, CheckList, PageBanner, useSeo } from '../components/UI.jsx';
import ContactForm from '../components/ContactForm.jsx';

const STEPS = [['Talk and level check', 'A short chat about your background and goal, so you start at the right level.'], ['Learn with practice', 'Every concept is followed by hands-on tasks, not only theory.'], ['Build a real project', 'You build a working project that you can show in your portfolio.'], ['Review and guidance', 'Regular code reviews, feedback and help with next steps.']];

export default function Training() {
  useSeo('Training', 'Student, fresher, professional, corporate, college campus, summer, winter and 6 months industrial training in web, mobile and AI development.');
  const st = GSTYLE.training;
  const { hash } = useLocation();
  const [params] = useSearchParams();
  const prog = PROGRAMS.find((p) => p.slug === params.get('program'));
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 150);
  }, [hash]);
  return (
    <>
      <PageBanner eyebrow="Training" title="Learn web, app and AI development from a working developer." text="Practical, project-based programs for students, freshers, professionals, companies and colleges." crumbs={[[null, 'Training']]} group="training" />

      <Section>
        <Heading eyebrow="Programs" title="Choose the program that fits you" text="Batch dates and fees are shared when you enquire." group="training" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((p) => (
            <Link key={p.slug} to={`/training/${p.slug}`} className={`reveal group flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition hover:-translate-y-1 ${st.hover}`}>
              <div className={`h-1 ${st.solid}`} />
              <div className="flex flex-1 flex-col p-5">
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${st.bg}`}><Icon name={p.icon} className={`h-5 w-5 ${st.text}`} /></div>
                <h3 className="mb-1 font-bold">{p.title}</h3>
                <p className="mb-4 flex-1 text-sm text-mute">{p.tagline}</p>
                <p className="mb-3 flex items-center gap-2 text-xs text-fog"><Clock className={`h-4 w-4 ${st.text}`} />{p.duration}</p>
                <span className={`inline-flex items-center gap-1 text-sm font-semibold ${st.text}`}>View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Band>
        <Section>
          <Heading eyebrow="Tracks" title="What you can learn" text="Every program is built around one of these tracks." group="web" />
          <div className="grid gap-5 md:grid-cols-2">
            {TRACKS.map((t, i) => {
              const g = GSTYLE[['web', 'mobile', 'backend', 'ai'][i]];
              return (
                <div key={t.id} className={`reveal rounded-xl border bg-ink p-6 ${g.border}`}>
                  <div className="mb-4 flex items-center gap-3"><span className={`flex h-10 w-10 items-center justify-center rounded-lg ${g.bg}`}><Icon name={t.icon} className={`h-5 w-5 ${g.text}`} /></span><h3 className={`text-lg font-bold ${g.text}`}>{t.title}</h3></div>
                  <CheckList items={t.modules} group={['web', 'mobile', 'backend', 'ai'][i]} />
                </div>
              );
            })}
          </div>
        </Section>
      </Band>

      <Section>
        <Heading eyebrow="How it works" title="How our training runs" group="training" />
        <ol className="grid gap-4 md:grid-cols-4">
          {STEPS.map(([t, d], i) => <li key={t} className="reveal rounded-xl border border-line bg-panel p-5"><span className={`font-mono text-xs ${st.text}`}>0{i + 1}</span><h3 className="mt-2 font-bold">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></li>)}
        </ol>
      </Section>

      <Band>
        <Section id="enquire" className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <Heading eyebrow="Enquire" title="Join a batch or ask a question" text="Tell us which program interests you. We will share the next batch dates, fees and how to join." group="training" />
            <Art icon="GraduationCap" group="training" className="hidden h-40 w-full rounded-xl border border-line md:flex" />
          </div>
          <ContactForm type="training" defaultService={prog ? prog.title : ''} />
        </Section>
      </Band>
    </>
  );
}
