import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { GROUPS, SERVICES, SITE } from '../data/site.js';
import { GSTYLE } from '../data/theme.js';
import { PROGRAMS } from '../data/training.js';
import { Btn, Heading, Section, Band, CtaBand, Img, Icon, useSeo } from '../components/UI.jsx';
import HeroSlider from '../components/HeroSlider.jsx';
import TechMarquee from '../components/TechMarquee.jsx';

const THREE = [
  ['whoWeAre', 'Who we are', 'ABNextGen Digital is a software and AI studio. We help startups, businesses and individuals turn ideas into modern websites, apps and intelligent tools.', '/about', 'About us', 'text-sky-600', 'bg-sky-400'],
  ['whatWeDo', 'What we do', 'We design and build websites, Android and Flutter apps, backend systems and AI solutions such as chatbots, RAG assistants and agents.', '/services', 'Our services', 'text-amber-700', 'bg-amber-400'],
  ['whyChooseUs', 'Why choose us', `You talk directly to the developer, get clear pricing from ${SITE.startingPrice}, receive clean code you own and get support after launch.`, '/products#pricing', 'See pricing', 'text-rose-600', 'bg-rose-400'],
];
const STRIP = [['Websites and web apps', 'text-sky-600'], ['Android (Kotlin) and Flutter', 'text-amber-700'], ['Backend and APIs', 'text-violet-600'], ['AI chatbots, RAG and agents', 'text-rose-600']];

export default function Home() {
  useSeo('Software and AI Solutions', 'ABNextGen Digital builds websites, Android and Flutter apps, backend systems and AI solutions.');
  const main = GROUPS.filter((g) => g.image);
  const more = SERVICES.filter((s) => s.group === 'other');
  return (
    <>
      <HeroSlider />

      <Band>
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {STRIP.map(([t, c]) => <p key={t} className="flex items-center gap-2 font-semibold"><Check className={`h-4 w-4 ${c}`} />{t}</p>)}
        </div>
      </Band>

      <Section>
        <Heading eyebrow="Our Services" title="Everything you need to launch and grow online" text="Websites, mobile apps, backend systems and AI. Pick one or combine them." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {main.map((g) => {
            const st = GSTYLE[g.id];
            return (
              <article key={g.id} className={`reveal group flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition hover:-translate-y-1 ${st.hover}`}>
                <div className={`h-1 ${st.solid}`} />
                <Img name={g.image} alt={g.title} className="h-44 w-full" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className={`mb-2 text-lg font-bold ${st.text}`}>{g.title}</h3>
                  <p className="mb-4 flex-1 text-sm text-mute">{g.blurb}</p>
                  <ul className="mb-4 space-y-1 text-sm">
                    {SERVICES.filter((s) => s.group === g.id).slice(0, 3).map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className="text-mute hover:text-lime">› {s.title}</Link></li>)}
                  </ul>
                  <Link to={`/services#${g.id}`} className={`inline-flex items-center gap-1 text-sm font-semibold ${st.text}`}>Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className="reveal mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-panel p-5">
          <span className="font-display font-bold text-emerald-600">More services:</span>
          {more.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-sm hover:border-emerald-400"><Icon name={s.icon} className="h-4 w-4 text-emerald-600" />{s.title}</Link>
          ))}
          <Link to="/services" className="ml-auto text-sm font-semibold text-lime">View all services →</Link>
        </div>
      </Section>

      <Band>
        <Section>
          <div className="grid gap-8 md:grid-cols-3">
            {THREE.map(([img, t, d, to, l, tc, bc]) => (
              <article key={t} className="reveal">
                <div className="overflow-hidden rounded-xl border border-line"><Img name={img} alt={t} className="aspect-[3/2] w-full" /></div>
                <span className={`mt-5 block h-1 w-12 rounded ${bc}`} />
                <h3 className={`mt-3 text-xl font-bold ${tc}`}>{t}</h3>
                <p className="mt-2 text-mute">{d}</p>
                <Link to={to} className="mt-3 inline-flex items-center gap-1 font-semibold text-lime">{l} <ArrowRight className="h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </Section>
      </Band>

      <Section>
        <Heading eyebrow="Technologies" title="Tools we build with" text="Modern, proven technologies chosen for each project." center />
        <TechMarquee />
        <div className="mt-8 text-center"><Btn to="/technologies" variant="ghost">View all technologies</Btn></div>
      </Section>

      <Band>
        <Section>
          <Heading eyebrow="Training" title="Learn web, app and AI development" text="Practical programs for students, freshers, professionals, companies and colleges." group="training" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.slice(0, 4).map((p) => (
              <Link key={p.slug} to={`/training/${p.slug}`} className="reveal group rounded-xl border border-line bg-ink p-5 transition hover:-translate-y-1 hover:border-cyan-500">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/15"><Icon name={p.icon} className="h-5 w-5 text-cyan-700" /></span>
                <h3 className="mt-3 font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-mute">{p.duration}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8"><Btn to="/training">See all training programs</Btn></div>
        </Section>
      </Band>

      <Section>
        <div className="reveal flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-gradient-to-r from-lime/10 via-panel to-sky-400/10 p-8">
          <div>
            <p className="text-sm text-mute">Projects start from</p>
            <p className="bg-gradient-to-r from-lime to-sky-400 bg-clip-text font-display text-5xl font-extrabold text-transparent">{SITE.startingPrice}</p>
          </div>
          <p className="max-w-md text-mute">Clear pricing, shared in writing before any work starts. Final cost depends on scope and complexity.</p>
          <Btn to="/products#pricing">View pricing</Btn>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
