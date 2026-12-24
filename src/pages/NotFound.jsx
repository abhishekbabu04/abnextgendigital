import { Btn, Section, useSeo } from '../components/UI.jsx';

export default function NotFound() {
  useSeo('Page not found');
  return (
    <Section className="text-center">
      <p className="font-mono text-lime">404</p>
      <h1 className="mt-2 text-4xl font-bold">This page does not exist.</h1>
      <div className="mt-8"><Btn to="/">Back to home</Btn></div>
    </Section>
  );
}
