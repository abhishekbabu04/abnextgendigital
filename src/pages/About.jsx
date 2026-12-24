import { Mail, Phone, MapPin, GraduationCap, Briefcase } from 'lucide-react';
import { SITE, WHY } from '../data/site.js';
import { FOUNDER } from '../data/founder.js';
import { Heading, Section, Band, Tags, CtaBand, Img, PageBanner, CheckList, PortfolioBand, useSeo } from '../components/UI.jsx';

const BLOCKS = [
  ['Company', 'ABNextGen Digital is a software and AI solutions studio founded by Abhishek Babu. We build websites, Android and Flutter apps, backend systems and AI solutions for startups, businesses and individuals.', 'border-sky-400/40', 'text-sky-600'],
  ['Mission', 'To help people turn ideas into reliable digital products using modern technology, honest communication and clean code.', 'border-amber-400/40', 'text-amber-700'],
  ['Vision', 'A world where good software and practical AI are within reach of every small business and founder.', 'border-violet-400/40', 'text-violet-600'],
  ['Values and beliefs', 'We believe in clear scope, fair pricing and quality that lasts. We use technology to make things simple, and we build products that still work well as your business grows.', 'border-rose-400/40', 'text-rose-600'],
];

function Timeline({ items, icon: I, color, dot }) {
  return (
    <ol className="relative space-y-5 border-l border-line pl-6">
      {items.map((e) => (
        <li key={e.title + e.time} className="reveal relative rounded-xl border border-line bg-panel p-5">
          <span className={`absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full ${dot}`}><I className="h-2.5 w-2.5 text-ink" /></span>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div><h3 className="text-lg font-bold">{e.title}</h3><p className={`text-sm ${color}`}>{e.place}</p></div>
            <div className="flex gap-2 text-xs">
              {e.note && <span className={`rounded-full border border-current px-3 py-1 ${color}`}>{e.note}</span>}
              <span className="rounded-full border border-line px-3 py-1 font-mono text-mute">{e.time}</span>
            </div>
          </div>
          <p className="mt-3 text-mute">{e.text}</p>
          {e.tags && <div className="mt-3"><Tags items={e.tags} /></div>}
        </li>
      ))}
    </ol>
  );
}

export default function About() {
  useSeo('About us', 'About ABNextGen Digital, a software and AI solutions studio, and its founder Abhishek Babu.');
  const f = FOUNDER;
  const info = [[MapPin, 'Location', f.location, 'text-rose-600'], [Mail, 'Email', SITE.email, 'text-sky-600'], [Phone, 'Phone', f.phone, 'text-amber-700']];
  return (
    <>
      <PageBanner eyebrow="About us" title={`${SITE.name} builds software that businesses can rely on.`} text="From the first screen to the server and the AI behind it, we turn ideas into modern digital products." crumbs={[[null, 'About us']]} bg="aboutBanner" />

      <Section className="grid gap-5 md:grid-cols-2">
        {BLOCKS.map(([t, d, b, c]) => (
          <div key={t} className={`reveal rounded-xl border bg-panel p-7 ${b}`}>
            <h2 className={`mb-3 text-xl font-bold ${c}`}>{t}</h2>
            <p className="text-mute">{d}</p>
          </div>
        ))}
      </Section>

      <Band>
        <Section className="grid gap-10 md:grid-cols-2">
          <div>
            <Heading eyebrow="Why choose us" title="What you get when you work with us" />
            <ul className="reveal space-y-4">{WHY.map(([t, d]) => <li key={t}><span className="font-bold">{t}</span><p className="text-sm text-mute">{d}</p></li>)}</ul>
          </div>
          <div>
            <Heading eyebrow="Our approach" title="How we work" />
            <div className="reveal space-y-4 text-mute">
              <p>We plan first, design the screens, then build in small steps with regular demos.</p>
              <p>Every project is tested on real devices before launch, and we stay available after going live.</p>
              <CheckList items={['You talk directly to the developer', 'Clear scope and timeline in writing', 'You own the code and the data']} />
            </div>
          </div>
        </Section>
      </Band>

      <Section>
        <Heading eyebrow="Our team" title="Meet the founder" group="mobile" />
        <div className="reveal grid items-start gap-8 rounded-2xl border border-line bg-gradient-to-br from-amber-400/10 via-panel to-sky-400/10 p-6 md:grid-cols-[260px_1fr] md:p-8">
          <div className="mx-auto w-full max-w-[260px] overflow-hidden rounded-xl border border-amber-400/40"><Img name="aboutOwner" alt={f.name} eager className="aspect-[4/5] w-full object-top" /></div>
          <div>
            <h3 className="text-3xl font-bold">{f.name}</h3>
            <p className="mb-5 text-amber-700">{f.role}</p>
            <div className="space-y-3 text-mute">{f.bio.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {info.map(([I, label, val, c]) => (
                <div key={label} className="rounded-lg border border-line bg-ink/60 p-3">
                  <p className={`flex items-center gap-2 font-mono text-xs uppercase ${c}`}><I className="h-4 w-4" />{label}</p>
                  <p className="mt-1 break-words text-sm">{val}</p>
                </div>
              ))}
            </div>
            <div className="mt-6"><Tags items={f.skills} /></div>
          </div>
        </div>
      </Section>

      <Section className="grid gap-12 pt-0 lg:grid-cols-2">
        <div><Heading eyebrow="Experience" title="Where I have worked" group="web" /><Timeline items={f.experience} icon={Briefcase} color="text-sky-600" dot="bg-sky-400" /></div>
        <div><Heading eyebrow="Education" title="Where I studied" group="backend" /><Timeline items={f.education} icon={GraduationCap} color="text-violet-600" dot="bg-violet-400" /></div>
      </Section>

      <Section className="pt-0"><PortfolioBand /></Section>
      <CtaBand />
    </>
  );
}
