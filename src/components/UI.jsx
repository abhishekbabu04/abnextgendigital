import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ArrowRight, ExternalLink, Github, Plus, Minus, ChevronRight, MessageCircle, Check, Globe, Layers, ShoppingCart, MonitorSmartphone, Smartphone, Blocks, Server,
  MessageSquare, Plug, Database, Workflow, Atom, Bot, Code2, Rocket, LayoutDashboard, Palette, Gauge, Cloud, LifeBuoy, FileSearch, Sparkles, Link2, Code, Wind, Leaf, Zap,
  CalendarCheck, GraduationCap, Receipt, Headset, Briefcase, Building2, School, Sun, Factory, Snowflake,
} from 'lucide-react';
import { IMAGES } from '../data/images.js';
import { SITE, PRICING_FACTORS, FAQ } from '../data/site.js';
import { GSTYLE } from '../data/theme.js';

const ICONS = { ArrowRight, Globe, Layers, ShoppingCart, MonitorSmartphone, Smartphone, Blocks, Server, MessageSquare, Plug, Database, Workflow, Atom, Bot, Code2, Rocket, LayoutDashboard, Palette, Gauge, Cloud, LifeBuoy, FileSearch, Sparkles, Link2, Code, Wind, Leaf, Zap, CalendarCheck, GraduationCap, Receipt, Headset, Briefcase, Building2, School, Sun, Factory, Snowflake };

export function useSeo(title, description) {
  useEffect(() => {
    const full = `${title} | ABNextGen Digital`;
    const url = `${window.location.origin}${window.location.pathname}`;
    document.title = full;

    const setMeta = (selector, attr, key, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    // Keep standard, Open Graph and Twitter metadata in sync on every SPA route.
    const pageDescription = description || 'Website, app, backend and AI development by ABNextGen Digital in Kanpur.';
    setMeta('meta[name="description"]', 'name', 'description', pageDescription);
    setMeta('meta[property="og:description"]', 'property', 'og:description', pageDescription);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
    setMeta('meta[name="robots"]', 'name', 'robots', title === 'Page not found' ? 'noindex, follow' : 'index, follow');
    setMeta('meta[property="og:title"]', 'property', 'og:title', full);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', full);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');

    const imageMeta = document.querySelector('meta[property="og:image"]');
    if (imageMeta?.content) {
      const imageUrl = new URL(imageMeta.content, window.location.origin).href;
      setMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);
    }

    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.rel = 'canonical';
      document.head.appendChild(canon);
    }
    canon.href = url;
    window.scrollTo(0, 0);
  }, [title, description]);
}

export const hasImg = (name) => Boolean(IMAGES[name]);

// Image nahi hai to kuch render nahi hota (placeholder nahi dikhta)
export function Img({ name, alt = '', className = '', eager = false }) {
  const src = IMAGES[name];
  if (!src) return null;
  return <img src={src} alt={alt} decoding="async" loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : 'auto'} className={`object-cover ${className}`} />;
}

export function Icon({ name, className }) {
  const C = ICONS[name] || Code2;
  return <C className={className} aria-hidden="true" />;
}

// Image na ho to rangeen gradient + bada icon
export function Art({ icon = 'Code2', group = 'tech', className = '' }) {
  const g = GSTYLE[group] || GSTYLE.tech;
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-panel ${className}`} aria-hidden="true">
      <div className={`absolute inset-0 bg-gradient-to-br ${g.glow} via-transparent to-transparent`} />
      <div className="grid-bg absolute inset-0 opacity-40" />
      <div className={`relative flex h-20 w-20 items-center justify-center rounded-2xl border ${g.border} ${g.bg}`}><Icon name={icon} className={`h-10 w-10 ${g.text}`} /></div>
    </div>
  );
}

export function Logo({ footer = false }) {
  const [bad, setBad] = useState(false);
  const size = footer ? 'h-14 w-14' : 'h-12 w-12 md:h-14 md:w-14';
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="ABNextGen Digital home">
      {IMAGES.logo && !bad ? <img src={IMAGES.logo} alt="" width="56" height="56" decoding="async" fetchpriority="high" onError={() => setBad(true)} className={`${size} shrink-0 rounded-full object-cover`} /> : (
        <span className={`${size} flex shrink-0 items-center justify-center rounded-full bg-lime font-display text-lg font-extrabold text-white`}>AB</span>
      )}
      <span className="leading-none">
        <span className="block font-display text-xl font-extrabold md:text-2xl"><span className="text-fog">AB</span><span className="text-lime">NextGen</span></span>
        <span className="mt-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-fog"><span className="h-px w-4 bg-fog/40" />Digital<span className="h-px w-4 bg-fog/40" /></span>
      </span>
    </Link>
  );
}

export function Btn({ to, href, variant = 'primary', children, ...rest }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition';
  const styles = variant === 'primary' ? 'bg-gradient-to-r from-lime to-sky-500 text-white hover:brightness-110' : variant === 'light' ? 'border border-white/50 text-white hover:bg-white/15' : 'border border-line text-fog hover:border-lime hover:text-lime';
  const cls = `${base} ${styles}`;
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}

export function Heading({ eyebrow, title, text, center, group = 'tech' }) {
  const g = GSTYLE[group] || GSTYLE.tech;
  return (
    <div className={`reveal mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`mb-3 font-mono text-xs uppercase tracking-widest ${g.text}`}>{eyebrow}</p>}
      <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
      <span className={`mt-4 block h-1 w-16 rounded bg-gradient-to-r from-lime via-sky-400 to-violet-400 ${center ? 'mx-auto' : ''}`} />
      {text && <p className="mt-4 text-mute">{text}</p>}
    </div>
  );
}

export function Section({ children, className = '', id }) {
  return <section id={id} className={`mx-auto max-w-6xl px-5 py-14 md:py-20 ${className}`}>{children}</section>;
}

export function Band({ children, className = '' }) {
  return <div className={`border-y border-line bg-gradient-to-b from-panel/80 to-panel/30 ${className}`}>{children}</div>;
}

export function PageBanner({ eyebrow, title, text, crumbs = [], bg, group = 'tech' }) {
  const g = GSTYLE[group] || GSTYLE.tech;
  return (
    <div className="relative overflow-hidden border-b border-line bg-panel">
      {bg && hasImg(bg) && <Img name={bg} alt="" eager className="absolute inset-0 h-full w-full opacity-25" />}
      <div className={`absolute inset-0 bg-gradient-to-br ${g.glow} via-transparent to-transparent`} />
      <div className="relative mx-auto max-w-6xl px-5 py-14 md:py-20">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1 text-sm text-mute">
            <Link to="/" className="hover:text-lime">Home</Link>
            {crumbs.map(([to, l]) => <span key={l} className="flex items-center gap-1"><ChevronRight className="h-4 w-4" />{to ? <Link to={to} className="hover:text-lime">{l}</Link> : <span className="text-fog">{l}</span>}</span>)}
          </nav>
        )}
        {eyebrow && <p className={`mb-3 font-mono text-xs uppercase tracking-widest ${g.text}`}>{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg text-mute">{text}</p>}
      </div>
    </div>
  );
}

export function Tags({ items, group = 'tech' }) {
  const g = GSTYLE[group] || GSTYLE.tech;
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => <span key={t} className={`rounded-full border px-3 py-1 text-xs text-fog ${g.border} ${g.bg}`}>{t}</span>)}
    </div>
  );
}

export function CheckList({ items, group = 'tech' }) {
  const g = GSTYLE[group] || GSTYLE.tech;
  return <ul className="space-y-2">{items.map((f) => <li key={f} className="flex gap-2 text-mute"><Check className={`mt-1 h-4 w-4 shrink-0 ${g.text}`} />{f}</li>)}</ul>;
}

export function ServiceCard({ s }) {
  const g = GSTYLE[s.group] || GSTYLE.tech;
  const banner = `svc-${s.slug}`;
  return (
    <Link to={`/services/${s.slug}`} className={`reveal group flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition hover:-translate-y-1 ${g.hover}`}>
      <div className={`h-1 ${g.solid}`} />
      {hasImg(banner) ? <Img name={banner} alt={s.title} className="h-40 w-full" /> : <Art icon={s.icon} group={s.group} className="h-40 w-full" />}
      <div className="flex flex-1 flex-col p-5">
        <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${g.bg}`}><Icon name={s.icon} className={`h-4 w-4 ${g.text}`} /></div>
        <h3 className="mb-1 font-bold">{s.title}</h3>
        <p className="mb-4 flex-1 text-sm text-mute">{s.tagline}</p>
        <span className={`inline-flex items-center gap-1 text-sm font-semibold ${g.text}`}>Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

export function SideLinks({ title, links, group = 'tech' }) {
  const g = GSTYLE[group] || GSTYLE.tech;
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-panel">
      <h3 className={`border-b border-line px-5 py-4 font-display font-bold ${g.text}`}>{title}</h3>
      <ul>
        {links.map(([to, label]) => (
          <li key={to} className="border-b border-line last:border-0">
            <NavLink to={to} className={({ isActive }) => `flex items-center justify-between px-5 py-3 text-sm transition hover:text-lime ${isActive ? `bg-ink ${g.text}` : 'text-mute'}`}>{label}<ChevronRight className="h-4 w-4" /></NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function QuoteCard({ service = '' }) {
  return (
    <aside className="rounded-xl border border-lime/40 bg-gradient-to-br from-lime/10 via-panel to-sky-400/10 p-5">
      <h3 className="font-display font-bold">Need this for your business?</h3>
      <p className="mt-2 text-sm text-mute">Projects start from {SITE.startingPrice}. Tell us what you need and get a clear plan and price.</p>
      <div className="mt-4 flex flex-col gap-2">
        <Btn to={`/quote${service ? `?service=${service}` : ''}`}>Get a quote</Btn>
        <Btn href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" variant="ghost"><MessageCircle className="h-4 w-4" />WhatsApp us</Btn>
      </div>
    </aside>
  );
}

export function ProjectCard({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="reveal flex flex-col overflow-hidden rounded-xl border border-line bg-panel transition hover:border-lime/60">
      <div className="relative">
        {hasImg(p.image) ? <Img name={p.image} alt={p.title} className="h-48 w-full object-top" /> : <Art icon="Globe" className="h-48 w-full" />}
        {p.placeholder && <span className="absolute left-3 top-3 rounded bg-lime px-2 py-1 font-mono text-[10px] font-semibold uppercase text-ink">Sample</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 text-lg font-bold">{p.title}</h3>
        <p className="mb-4 text-sm text-mute">{p.desc}</p>
        <Tags items={p.tech} />
        {open && <p className="mt-4 text-sm text-fog/80">{p.details}</p>}
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="text-sm font-semibold text-lime">{open ? 'Hide details' : 'View details'}</button>
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-sky-600 hover:text-fog"><ExternalLink className="h-4 w-4" />Live demo</a>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-mute hover:text-fog"><Github className="h-4 w-4" />GitHub</a>}
        </div>
      </div>
    </article>
  );
}

export function PortfolioBand() {
  return (
    <div className="reveal flex flex-wrap items-center justify-between gap-4 rounded-xl border border-lime/40 bg-gradient-to-r from-lime/10 via-panel to-sky-400/10 p-6">
      <div>
        <h3 className="text-lg font-bold">See the full portfolio</h3>
        <p className="text-sm text-mute">Websites, apps and games built by Abhishek Babu.</p>
      </div>
      <Btn href={SITE.portfolio} target="_blank" rel="noreferrer">Open portfolio <ExternalLink className="h-4 w-4" /></Btn>
    </div>
  );
}

export function Pricing() {
  return (
    <Section>
      <div className="reveal grid gap-8 rounded-2xl border border-line bg-gradient-to-br from-lime/10 via-panel to-violet-400/10 p-8 md:grid-cols-[.9fr_1.1fr] md:p-12">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-lime">Pricing</p>
          <p className="text-sm text-mute">Projects start from</p>
          <p className="bg-gradient-to-r from-lime to-sky-400 bg-clip-text font-display text-6xl font-extrabold text-transparent">{SITE.startingPrice}</p>
          <p className="mt-4 text-sm text-mute">The final price depends on your project and is shared in writing before any work starts.</p>
          <div className="mt-6"><Btn to="/quote">Get your exact quote</Btn></div>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-bold">What decides the price</h3>
          <ul className="space-y-4">
            {PRICING_FACTORS.map(([t, d]) => <li key={t} className="border-t border-line pt-4"><span className="font-bold">{t}</span><p className="text-sm text-mute">{d}</p></li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section>
      <Heading eyebrow="FAQ" title="Questions we hear often" />
      <div className="max-w-3xl divide-y divide-line border-y border-line">
        {FAQ.map(([q, a], i) => (
          <div key={q}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left font-bold">
              {q}{open === i ? <Minus className="h-5 w-5 shrink-0 text-lime" /> : <Plus className="h-5 w-5 shrink-0 text-lime" />}
            </button>
            {open === i && <p className="pb-5 text-mute">{a}</p>}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function CtaBand() {
  return (
    <Section>
      <div className="reveal relative overflow-hidden rounded-2xl border border-line bg-panel">
        {hasImg('ctaBanner') && <Img name="ctaBanner" alt="" className="absolute inset-0 h-full w-full opacity-30" />}
        <div className="absolute inset-0 bg-gradient-to-r from-sky-400/20 via-violet-400/15 to-rose-400/20" />
        <div className="relative p-8 text-center md:p-14">
          <h2 className="mx-auto max-w-xl text-3xl font-bold md:text-4xl">Have an idea? Let’s build it properly.</h2>
          <p className="mx-auto mt-4 max-w-lg text-mute">Tell us what you need. You get a clear plan, timeline and price before any work starts.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Btn to="/quote">Get a quote</Btn>
            <Btn to="/contact" variant="ghost">Talk to us</Btn>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function MiniFaq({ items, title = 'Frequently asked questions' }) {
  return (
    <div className="reveal">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      <div className="divide-y divide-line rounded-xl border border-line bg-panel">
        {items.map(([q, a]) => (
          <details key={q} className="group px-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold">{q}<Plus className="h-4 w-4 shrink-0 text-lime transition group-open:rotate-45" /></summary>
            <p className="pb-4 text-mute">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
