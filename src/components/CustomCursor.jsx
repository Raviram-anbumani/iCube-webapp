import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || prefersReduced) return undefined;

    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setTimeout(() => setTrail({ x: e.clientX, y: e.clientY }), 55);
      const target = e.target;
      if (target && target.closest('a, button, [role="button"], input, textarea')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      {/* Trailing emerald particle aura */}
      <div
        className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[#39FF88]/25 blur-[3px]"
        style={{
          transform: `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%)`,
        }}
      />
      {/* Outer reticle */}
      <div
        className="fixed top-0 left-0 rounded-full border border-[#39FF88]/80 transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${
            isHovering ? 1.6 : 1
          })`,
          width: '30px',
          height: '30px',
          boxShadow: isHovering
            ? '0 0 20px rgba(57, 255, 136, 0.7)'
            : '0 0 10px rgba(0, 168, 107, 0.4)',
        }}
      />
      {/* Core dot */}
      <div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#B5FFCE]"
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
          boxShadow: '0 0 8px #39FF88',
        }}
      />
    </div>
  );
}
