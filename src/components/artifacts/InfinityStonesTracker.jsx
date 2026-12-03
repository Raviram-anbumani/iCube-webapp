import { useEffect, useState } from 'react';

export const INFINITY_STONES = [
  {
    id: 'space',
    name: 'SPACE STONE',
    color: '#3B82F6',
    glow: 'rgba(59, 130, 246, 0.75)',
    sectionId: 'home',
    label: 'HERO',
  },
  {
    id: 'mind',
    name: 'MIND STONE',
    color: '#FACC15',
    glow: 'rgba(250, 204, 21, 0.75)',
    sectionId: 'about',
    label: 'ORIGIN',
  },
  {
    id: 'reality',
    name: 'REALITY STONE',
    color: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.75)',
    sectionId: 'events',
    label: 'MISSIONS',
  },
  {
    id: 'time',
    name: 'TIME STONE',
    color: '#22C55E',
    glow: 'rgba(34, 197, 94, 0.85)',
    sectionId: 'timeline',
    label: 'TIMELINE',
  },
  {
    id: 'power',
    name: 'POWER STONE',
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.75)',
    sectionId: 'prizes',
    label: 'PRIZES',
  },
  {
    id: 'soul',
    name: 'SOUL STONE',
    color: '#F97316',
    glow: 'rgba(249, 115, 22, 0.75)',
    sectionId: 'team',
    label: 'COMMAND',
  },
];

export function InfinityStoneGem({ stone, active = true, size = 'md' }) {
  const dims = size === 'lg' ? 'w-11 h-11' : size === 'sm' ? 'w-4 h-4' : 'w-6 h-6';
  return (
    <div
      className={`relative flex items-center justify-center rounded-full transition-all duration-500 ${dims}`}
      style={{
        boxShadow: active ? `0 0 18px ${stone.glow}` : 'none',
        opacity: active ? 1 : 0.38,
      }}
    >
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <polygon
          points="20,3 33,12 30,30 20,37 10,30 7,12"
          fill={stone.color}
          stroke="#FFFFFF"
          strokeOpacity={active ? '0.8' : '0.25'}
          strokeWidth="1.5"
        />
        <polygon
          points="20,8 27,14 25,26 20,31 15,26 13,14"
          fill="#FFFFFF"
          fillOpacity={active ? '0.35' : '0.1'}
        />
      </svg>
    </div>
  );
}

export default function InfinityStonesTracker() {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';
      for (const stone of INFINITY_STONES) {
        const el = document.getElementById(stone.sectionId);
        if (el && el.offsetTop <= scrollY) {
          current = stone.sectionId;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Infinity Stones Section Navigator"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-3.5 py-4 px-2.5 rounded-full bg-[#030605]/80 backdrop-blur-xl border border-[#00A86B]/30 shadow-[0_8px_32px_rgba(0,0,0,0.7)]"
    >
      {INFINITY_STONES.map((stone) => {
        const isActive = activeId === stone.sectionId;
        return (
          <button
            key={stone.id}
            type="button"
            onClick={() => jumpTo(stone.sectionId)}
            title={`${stone.name} — ${stone.label}`}
            aria-label={`Jump to ${stone.label} (${stone.name})`}
            className="group relative flex items-center justify-center p-1"
          >
            <InfinityStoneGem stone={stone} active={isActive} size="sm" />
            <span className="pointer-events-none absolute right-9 whitespace-nowrap px-2.5 py-1 rounded bg-[#030605]/95 border border-[#00A86B]/40 font-tech text-[9px] tracking-[0.18em] text-[#B5FFCE] opacity-0 group-hover:opacity-100 transition-opacity">
              {stone.name} · {stone.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
