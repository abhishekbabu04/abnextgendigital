import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCTS, SITE } from '../data/site.js';
import { Section, Band, Heading, Art, CheckList, CtaBand, PageBanner, Btn, Pricing, Faq, useSeo } from '../components/UI.jsx';

const ADV = ['Built around your process, not a generic template', 'Clean, structured and maintainable code', 'Responsive on every device', 'Secure login and role-based access', 'Fast pages and efficient servers', 'Easy to add features later', 'Source code and data stay with you', 'Support after launch'];
const META = {
  'ecommerce-store': ['ShoppingCart', 'web'], 'admin-dashboard': ['LayoutDashboard', 'backend'], 'booking-system': ['CalendarCheck', 'mobile'], 'management-portal': ['GraduationCap', 'web'],
  'inventory-billing': ['Receipt', 'other'], 'ai-support': ['Headset', 'ai'], 'doc-qa': ['FileSearch', 'ai'], 'mobile-app': ['Smartphone', 'mobile'],
};

export default function Products() {
  useSeo('Our Products', 'Types of websites, apps and AI products built by ABNextGen Digital, with pricing and FAQ.');
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 120);
  }, [hash]);
  return (
    <>
      <PageBanner eyebrow="Our products" title="Products we build for businesses" text="These are the kinds of products we build. Each one is custom-made for your needs." crumbs={[[null, 'Our Products']]} />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p) => {
            const [icon, grp] = META[p.slug] || ['Code2', 'tech'];
            return (
              <article key={p.slug} className="reveal flex flex-col overflow-hidden rounded-xl border border-line bg-panel">
                <Art icon={icon} group={grp} className="h-36 w-full" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-2 font-bold">{p.title}</h3>
                  <p className="mb-4 text-sm text-mute">{p.desc}</p>
                  <div className="mt-auto"><CheckList items={p.features} group={grp} /></div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>
      <Band>
        <Section className="grid gap-10 md:grid-cols-2">
          <div>
            <Heading eyebrow="Advantages" title="Why our products work for you" />
            <div className="reveal"><CheckList items={ADV} /></div>
          </div>
          <div className="reveal self-center rounded-2xl border border-lime/40 bg-gradient-to-br from-lime/10 via-panel to-violet-400/10 p-8">
            <h3 className="text-2xl font-bold">Don’t see what you need?</h3>
            <p className="mt-3 text-mute">Every project is custom. Tell us about your idea and, starting from {SITE.startingPrice}, we will plan it with you.</p>
            <div className="mt-6"><Btn to="/quote">Get a quote</Btn></div>
          </div>
        </Section>
      </Band>
      <div id="pricing"><Pricing /></div>
      <Faq />
      <CtaBand />
    </>
  );
}
