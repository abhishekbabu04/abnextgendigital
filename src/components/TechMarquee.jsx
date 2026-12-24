import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Atom, Hexagon, Server, Leaf, Database, Zap, Code2, Feather, Link2, Workflow, Sparkles, Gem, Wind, Code, Braces, Flame, Plug } from 'lucide-react';
import { LOGOS } from '../data/site.js';
import { IMAGES } from '../data/images.js';

const ICONS = { Atom, Hexagon, Server, Leaf, Database, Zap, Code2, Feather, Link2, Workflow, Sparkles, Gem, Wind, Code, Braces, Flame, Plug };

function Row({ items, reverse }) {
  const track = useRef(null);
  const tween = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    tween.current = reverse
      ? gsap.fromTo(track.current, { xPercent: -50 }, { xPercent: 0, ease: 'none', duration: 45, repeat: -1 })
      : gsap.to(track.current, { xPercent: -50, ease: 'none', duration: 45, repeat: -1 });
    return () => tween.current && tween.current.kill();
  }, [reverse]);
  const list = [...items, ...items];
  return (
    <div className="overflow-hidden" style={{ maskImage: 'linear-gradient(to right,transparent,#000 8%,#000 92%,transparent)', WebkitMaskImage: 'linear-gradient(to right,transparent,#000 8%,#000 92%,transparent)' }}
      onMouseEnter={() => tween.current && tween.current.pause()} onMouseLeave={() => tween.current && tween.current.play()}>
      <div ref={track} className="flex w-max">
        {list.map(([name, key, icon, color], k) => {
          const I = ICONS[icon] || Code2;
          return (
            <div key={`${key}-${k}`} className="mr-5 flex h-24 w-52 shrink-0 items-center gap-3 rounded-xl border border-line bg-panel px-4" style={{ borderTop: `3px solid ${color}` }}>
              {IMAGES[key] ? <img src={IMAGES[key]} alt={name} loading="lazy" className="max-h-12 max-w-full object-contain" /> : (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg" style={{ background: `${color}22`, color }}><I className="h-6 w-6" /></span>
                  <span className="font-display text-base font-bold text-fog">{name}</span>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  const half = Math.ceil(LOGOS.length / 2);
  return (
    <div className="space-y-5" aria-label="Technologies we use">
      <Row items={LOGOS.slice(0, half)} />
      <Row items={LOGOS.slice(half)} reverse />
    </div>
  );
}
