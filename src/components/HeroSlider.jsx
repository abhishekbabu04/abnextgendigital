import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/site.js';
import { IMAGES } from '../data/images.js';
import { Btn } from './UI.jsx';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const PILL = {
  sky: 'border-sky-400/50 bg-sky-400/15 text-sky-300', amber: 'border-amber-400/50 bg-amber-400/15 text-amber-300',
  rose: 'border-rose-400/50 bg-rose-400/15 text-rose-300', violet: 'border-violet-400/50 bg-violet-400/15 text-violet-300',
};
const BAR = { sky: 'bg-sky-400', amber: 'bg-amber-400', rose: 'bg-rose-400', violet: 'bg-violet-400' };

export default function HeroSlider() {
  const root = useRef(null);
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [ready, setReady] = useState(false); // baaki slides ki images pehli image ke baad load hongi
  const n = HERO_SLIDES.length;

  useEffect(() => { const t = setTimeout(() => setReady(true), 1500); return () => clearTimeout(t); }, []);

  useEffect(() => {
    const slides = root.current.querySelectorAll('.slide');
    const rm = reduced();
    slides.forEach((el, k) => {
      if (k === i) {
        gsap.set(el, { zIndex: 2, pointerEvents: 'auto' });
        gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: rm ? 0 : 0.9, ease: 'power2.out', overwrite: true });
        if (!rm) {
          gsap.fromTo(el.querySelector('.s-img'), { scale: 1.08 }, { scale: 1, duration: 7, ease: 'none', overwrite: true });
          gsap.fromTo(el.querySelectorAll('.s-txt > *'), { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, delay: 0.25, ease: 'power3.out', overwrite: true });
        }
      } else {
        gsap.set(el, { zIndex: 1, pointerEvents: 'none' });
        gsap.to(el, { opacity: 0, duration: rm ? 0 : 0.9, overwrite: true });
      }
    });
  }, [i]);

  useEffect(() => {
    if (hold || !ready || reduced()) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 6500);
    return () => clearTimeout(t);
  }, [i, hold, ready, n]);

  return (
    <section ref={root} aria-roledescription="carousel" aria-label="Featured services" className="relative h-[480px] overflow-hidden border-b border-line bg-[#050B1A] md:h-[600px]" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      {HERO_SLIDES.map((s, k) => (
        <div key={s.img} className="slide absolute inset-0 opacity-0" aria-hidden={k !== i}>
          <div className="s-img absolute inset-0">
            {IMAGES[s.img] && (k === 0 || ready) && <img src={IMAGES[s.img]} alt="" decoding="async" fetchpriority={k === 0 ? 'high' : 'low'} className="h-full w-full object-cover" />}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B1A] via-[#050B1A]/75 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-6xl items-center px-5">
            <div className="s-txt max-w-xl">
              <p className={`mb-4 inline-block rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-widest ${PILL[s.color]}`}>{s.eyebrow}</p>
              <h1 className="text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl md:text-6xl">{s.title}</h1>
              <span className={`mt-5 block h-1 w-24 rounded ${BAR[s.color]}`} />
              <p className="mt-5 text-lg text-white/80">{s.text}</p>
              <div className="flex flex-wrap gap-3 pt-7">
                <Btn to={s.to}>{s.cta}</Btn>
                <Btn to="/quote" variant="light">Get a quote</Btn>
              </div>
            </div>
          </div>
        </div>
      ))}
      <button onClick={() => setI((i - 1 + n) % n)} aria-label="Previous slide" className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/85 text-fog hover:text-lime lg:flex"><ChevronLeft /></button>
      <button onClick={() => setI((i + 1) % n)} aria-label="Next slide" className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/85 text-fog hover:text-lime lg:flex"><ChevronRight /></button>
      <div className="absolute bottom-5 left-0 right-0 z-10 flex justify-center gap-2">
        {HERO_SLIDES.map((s, k) => <button key={s.img} onClick={() => setI(k)} aria-label={`Go to slide ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? `w-8 ${BAR[s.color]}` : 'w-2 bg-white/50'}`} />)}
      </div>
    </section>
  );
}
