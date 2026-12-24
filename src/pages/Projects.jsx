import { PROJECTS } from '../data/site.js';
import { Section, ProjectCard, CtaBand, PageBanner, PortfolioBand, useSeo } from '../components/UI.jsx';

export default function Projects() {
  useSeo('Portfolio', 'Selected projects by ABNextGen.');
  return (
    <>
      <PageBanner eyebrow="Portfolio" title="Our work" text="A few projects built by us. More websites, apps and games are in the full portfolio." crumbs={[[null, 'Portfolio']]} />
      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{PROJECTS.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
        <div className="mt-10"><PortfolioBand /></div>
      </Section>
      <CtaBand />
    </>
  );
}
