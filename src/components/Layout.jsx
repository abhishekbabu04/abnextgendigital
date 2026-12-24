import { Suspense, useEffect, useRef, useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { Menu, X, ChevronDown, Mail, Phone, MapPin, Github, Linkedin, Instagram } from 'lucide-react';
import { SITE, GROUPS, SERVICES, TECHS } from '../data/site.js';
import { GSTYLE } from '../data/theme.js';
import { Btn, Logo } from './UI.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import { PROGRAMS } from '../data/training.js';
import { LEGAL_LINKS } from '../data/legal.js';


const FLAT = [['/', 'Home'], ['/about', 'About us']];
const FLAT2 = [['/products', 'Our Products']];
const FLAT3 = [['/career', 'Career'], ['/contact', 'Contact us']];

function Panel({ children, className }) {
  const ref = useRef(null);
  useEffect(() => { gsap.fromTo(ref.current, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }); }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

function Menus({ open, setOpen }) {
  const cls = ({ isActive }) => `relative py-2 text-[15px] font-semibold transition hover:text-lime ${isActive ? 'text-lime after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded after:bg-lime' : 'text-fog'}`;
  const link = ([to, l]) => <li key={to}><NavLink to={to} end={to === '/'} className={cls}>{l}</NavLink></li>;
  const hover = (k) => ({
    onMouseEnter: () => setOpen(k), onMouseLeave: () => setOpen(null), onFocus: () => setOpen(k),
    onBlur: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); },
    onKeyDown: (e) => { if (e.key === 'Escape') setOpen(null); },
  });
  return (
    <ul className="hidden items-center gap-6 xl:flex">
      {FLAT.map(link)}
      <li className="static py-7" {...hover('services')}>
        <NavLink to="/services" className={({ isActive }) => `${cls({ isActive })} inline-flex items-center gap-1`}>Services <ChevronDown className="h-4 w-4" /></NavLink>
        {open === 'services' && (
          <Panel className="absolute left-0 right-0 top-full border-b border-line bg-panel shadow-2xl">
            <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-5">
              {GROUPS.map((g) => {
                const st = GSTYLE[g.id];
                return (
                  <div key={g.id}>
                    <p className={`mb-3 border-b-2 pb-2 font-display font-bold ${st.text} ${st.border}`}>{g.title}</p>
                    <ul className="space-y-1">
                      {SERVICES.filter((s) => s.group === g.id).map((s) => (
                        <li key={s.slug}><Link to={`/services/${s.slug}`} className={`block rounded px-2 py-1.5 text-sm text-mute hover:bg-ink ${st.text.replace('text-', 'hover:text-')}`}>{s.title}</Link></li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </Panel>
        )}
      </li>
      {FLAT2.map(link)}
      <li className="static py-7" {...hover('tech')}>
        <NavLink to="/technologies" className={({ isActive }) => `${cls({ isActive })} inline-flex items-center gap-1`}>Technologies <ChevronDown className="h-4 w-4" /></NavLink>
        {open === 'tech' && (
          <Panel className="absolute left-0 right-0 top-full border-b border-line bg-panel shadow-2xl">
            <div className="mx-auto grid max-w-7xl gap-x-6 gap-y-1 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
              {TECHS.map((t) => <Link key={t.slug} to={`/technologies/${t.slug}`} className="block rounded px-3 py-2 text-sm text-mute hover:bg-ink hover:text-lime">{t.title}</Link>)}
            </div>
          </Panel>
        )}
      </li>
      <li className="static py-7" {...hover('train')}>
        <NavLink to="/training" className={({ isActive }) => `${cls({ isActive })} inline-flex items-center gap-1`}>Training <ChevronDown className="h-4 w-4" /></NavLink>
        {open === 'train' && (
          <Panel className="absolute left-0 right-0 top-full border-b border-line bg-panel shadow-2xl">
            <div className="mx-auto grid max-w-7xl gap-x-6 gap-y-1 px-5 py-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROGRAMS.map((p) => <Link key={p.slug} to={`/training/${p.slug}`} className="block rounded px-3 py-2 text-sm text-mute hover:bg-ink hover:text-cyan-700">{p.title}</Link>)}
            </div>
          </Panel>
        )}
      </li>
      {FLAT3.map(link)}
    </ul>
  );
}

function MobileMenu({ close }) {
  const row = 'block rounded-md px-3 py-3';
  const A = ({ to, children }) => <NavLink to={to} end={to === '/'} onClick={close} className={({ isActive }) => `${row} ${isActive ? 'bg-panel text-lime' : 'text-fog'}`}>{children}</NavLink>;
  return (
    <nav className="max-h-[80vh] overflow-y-auto border-t border-line px-5 py-4 xl:hidden" aria-label="Mobile">
      {FLAT.map(([to, l]) => <A key={to} to={to}>{l}</A>)}
      <details className="group">
        <summary className={`${row} flex cursor-pointer list-none items-center justify-between`}>Services <ChevronDown className="h-4 w-4 transition group-open:rotate-180" /></summary>
        <div className="ml-3 border-l border-line pl-3">
          {GROUPS.map((g) => (
            <div key={g.id} className="py-2">
              <p className={`px-3 text-xs font-bold uppercase tracking-wider ${GSTYLE[g.id].text}`}>{g.title}</p>
              {SERVICES.filter((s) => s.group === g.id).map((s) => <A key={s.slug} to={`/services/${s.slug}`}>{s.title}</A>)}
            </div>
          ))}
        </div>
      </details>
      {FLAT2.map(([to, l]) => <A key={to} to={to}>{l}</A>)}
      <details className="group">
        <summary className={`${row} flex cursor-pointer list-none items-center justify-between`}>Technologies <ChevronDown className="h-4 w-4 transition group-open:rotate-180" /></summary>
        <div className="ml-3 border-l border-line pl-3">{TECHS.map((t) => <A key={t.slug} to={`/technologies/${t.slug}`}>{t.title}</A>)}</div>
      </details>
      <details className="group">
        <summary className={`${row} flex cursor-pointer list-none items-center justify-between`}>Training <ChevronDown className="h-4 w-4 transition group-open:rotate-180" /></summary>
        <div className="ml-3 border-l border-line pl-3">{PROGRAMS.map((p) => <A key={p.slug} to={`/training/${p.slug}`}>{p.title}</A>)}</div>
      </details>
      {FLAT3.map(([to, l]) => <A key={to} to={to}>{l}</A>)}
      <Link to="/quote" onClick={close} className="mt-3 block rounded-lg bg-lime px-4 py-3 text-center font-semibold text-ink">Get a quote</Link>
    </nav>
  );
}

function Navbar() {
  const [open, setOpen] = useState(null);
  const [mob, setMob] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(null); setMob(false); }, [pathname]);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur">
      <div className="h-1 bg-gradient-to-r from-lime via-sky-400 via-violet-400 to-rose-400" />
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Logo />
        <Menus open={open} setOpen={setOpen} />
        <div className="hidden xl:block"><Btn to="/quote">Get a quote</Btn></div>
        <button className="xl:hidden" onClick={() => setMob(!mob)} aria-label="Toggle menu" aria-expanded={mob}>{mob ? <X /> : <Menu />}</button>
      </div>
      {mob && <MobileMenu close={() => setMob(false)} />}
    </header>
  );
}

function Footer() {
  const soc = [['github', Github], ['linkedin', Linkedin], ['instagram', Instagram]].filter(([k]) => SITE.social[k]);
  const h = 'mb-4 border-b border-line pb-2 font-display text-sm font-bold';
  const l = 'text-sm text-mute hover:text-lime';
  const list = (ids) => SERVICES.filter((s) => ids.includes(s.group)).map((s) => <li key={s.slug}><Link className={l} to={`/services/${s.slug}`}>{s.title}</Link></li>);
  return (
    <footer className="border-t border-line bg-gradient-to-b from-panel/60 to-ink">
      <div className="h-1 bg-gradient-to-r from-lime via-sky-400 via-violet-400 to-rose-400" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <div>
          <Logo footer />
          <p className="mt-4 text-sm text-mute">Websites, Android and Flutter apps, backend systems and AI solutions.</p>
          <ul className="mt-5 space-y-2 text-sm text-mute">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />{SITE.address}</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-sky-600" /><a className="break-all hover:text-lime" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-amber-700" /><a className="hover:text-lime" href={`tel:+${SITE.whatsapp}`}>{SITE.phone}</a></li>
          </ul>
          {soc.length > 0 && <div className="mt-4 flex gap-3">{soc.map(([k, I]) => <a key={k} href={SITE.social[k]} target="_blank" rel="noreferrer" aria-label={k} className="text-mute hover:text-lime"><I className="h-5 w-5" /></a>)}</div>}
        </div>
        <div><h4 className={`${h} text-sky-600`}>Web and Mobile</h4><ul className="space-y-2">{list(['web', 'mobile'])}</ul></div>
        <div><h4 className={`${h} text-violet-600`}>Backend, AI and Support</h4><ul className="space-y-2">{list(['backend', 'ai', 'other'])}</ul></div>
        <div><h4 className={`${h} text-amber-700`}>Technologies</h4><ul className="space-y-2">{TECHS.map((t) => <li key={t.slug}><Link className={l} to={`/technologies/${t.slug}`}>{t.title}</Link></li>)}</ul></div>
        <div><h4 className={`${h} text-cyan-700`}>Training</h4><ul className="space-y-2">{PROGRAMS.map((p) => <li key={p.slug}><Link className={l} to={`/training/${p.slug}`}>{p.title}</Link></li>)}</ul></div>
        <div>
          <h4 className={`${h} text-rose-600`}>Company</h4>
          <ul className="space-y-2">
            {[['/about', 'About us'], ['/products', 'Our Products'], ['/contact#portfolio', 'Portfolio'], ['/products#pricing', 'Pricing and FAQ'], ['/training', 'Training'], ['/career', 'Career'], ['/quote', 'Get a quote'], ['/contact', 'Contact us']].map(([to, t]) => <li key={to}><Link className={l} to={to}>{t}</Link></li>)}
            <li><a className={l} href={SITE.portfolio} target="_blank" rel="noreferrer">Live portfolio</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-mute">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">{LEGAL_LINKS.map(([to, t]) => <Link key={to} to={to} className="hover:text-lime">{t}</Link>)}</p>
      </div>
    </footer>
  );
}

function Skeleton() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16" aria-busy="true" aria-label="Loading">
      <div className="h-4 w-32 animate-pulse rounded bg-panel" />
      <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-panel" />
      <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-panel" />
      <div className="mt-10 grid gap-4 md:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-xl bg-panel" />)}</div>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  // Scroll-reveal: `.reveal` elements jab screen par aate hain tab upar uthte hain.
  // MutationObserver lazy-load hue pages ke elements ko bhi pakad leta hai (blank page nahi dikhta).
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = new WeakSet();
    const show = (el) => { if (reduce) el.style.opacity = 1; else gsap.to(el, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', overwrite: true }); };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    const scan = () => document.querySelectorAll('.reveal').forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      if (!reduce) gsap.set(el, { y: 28 });
      io.observe(el);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  // SEO: structured data (Google ko company ki jaankari)
  useEffect(() => {
    const o = window.location.origin;
    const ld = {
      '@context': 'https://schema.org', '@type': 'ProfessionalService', name: SITE.name, url: o, logo: `${o}/img/logo.webp`, image: `${o}/img/logo.webp`,
      email: SITE.email, telephone: SITE.phone, priceRange: `From ${SITE.startingPrice}`, areaServed: 'IN',
      description: 'Website, Android and Flutter app, backend and AI solutions (chatbots, RAG, AI agents).',
      address: { '@type': 'PostalAddress', addressLocality: 'Kanpur', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
      founder: { '@type': 'Person', name: SITE.owner },
    };
    let el = document.getElementById('ld-json');
    if (!el) { el = document.createElement('script'); el.id = 'ld-json'; el.type = 'application/ld+json'; document.head.appendChild(el); }
    el.textContent = JSON.stringify(ld);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ErrorBoundary key={pathname}>
          <Suspense fallback={<Skeleton />}><Outlet /></Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-30 rounded-full bg-[#1faa59] px-4 py-3 text-sm font-semibold text-white shadow-lg">WhatsApp</a>
    </div>
  );
}
