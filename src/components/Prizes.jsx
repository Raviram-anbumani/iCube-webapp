import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Award, Briefcase } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';
import StormbreakerArtifact from './artifacts/StormbreakerArtifact';

export default function Prizes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [displayAmount, setDisplayAmount] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayAmount(EVENT_CONFIG.prizePool);
      return undefined;
    }

    const duration = 1400;
    const start = performance.now();
    let rafId = null;

    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayAmount(Math.round(eased * EVENT_CONFIG.prizePool));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [inView]);

  const formattedPool = `₹${displayAmount.toLocaleString('en-IN')}`;

  return (
    <section
      id="prizes"
      ref={ref}
      className="relative py-24 sm:py-32 bg-[#06140E] border-y border-[#00A86B]/20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(57,255,136,0.16),transparent_62%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            STORMBREAKER FORGE // REWARDS OF INNOVATION
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase mb-10">
            GLORY AWAITS THE INNOVATORS
          </h2>
        </motion.div>

        {/* Stormbreaker + Massive Metallic 3D Prize Pool Podium */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative max-w-4xl mx-auto rounded-2xl bg-gradient-to-b from-[#18221E] to-[#030605] border border-[#00A86B]/45 p-8 sm:p-14 shadow-[0_24px_80px_rgba(0,0,0,0.8)] mb-12 overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#39FF88] to-transparent" />

          {/* Stormbreaker flanking artifacts */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute -left-8 top-1/2 -translate-y-1/2 opacity-55 pointer-events-none"
          >
            <StormbreakerArtifact className="w-44 h-44" />
          </div>
          <div
            aria-hidden="true"
            className="hidden md:block absolute -right-8 top-1/2 -translate-y-1/2 opacity-55 pointer-events-none -scale-x-100"
          >
            <StormbreakerArtifact className="w-44 h-44" />
          </div>

          <div className="relative z-10">
            <div className="w-16 h-16 rounded-full bg-[#00A86B]/15 border border-[#39FF88]/55 flex items-center justify-center mx-auto mb-6 shadow-[0_0_32px_rgba(57,255,136,0.45)]">
              <Trophy className="w-8 h-8 text-[#39FF88]" />
            </div>

            <div
              className="font-display text-6xl sm:text-8xl md:text-9xl tracking-wider text-metallic"
              style={{
                filter: 'drop-shadow(0 0 28px rgba(57, 255, 136, 0.45))',
              }}
            >
              {formattedPool}
            </div>

            <p className="font-tech text-sm sm:text-base tracking-[0.32em] text-[#39FF88] font-bold uppercase mt-3">
              TOTAL PRIZE POOL
            </p>
            <p className="text-sm sm:text-base text-[#B9C5C0] mt-4 max-w-xl mx-auto">
              Earn exciting prizes for your hard work and creativity!
            </p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="rounded-xl bg-[#18221E]/90 border border-[#00A86B]/30 p-6 text-left">
            <Trophy className="w-6 h-6 text-[#39FF88] mb-3" />
            <h3 className="font-display text-2xl tracking-wider text-[#F4FAF7] mb-1">
              TRACK AWARDS
            </h3>
            <p className="text-xs sm:text-sm text-[#B9C5C0]">
              Separate cash awards allocated for both InnoWel and Idea-O-Lite tracks.
            </p>
          </div>
          <div className="rounded-xl bg-[#18221E]/90 border border-[#00A86B]/30 p-6 text-left">
            <Briefcase className="w-6 h-6 text-[#00A86B] mb-3" />
            <h3 className="font-display text-2xl tracking-wider text-[#F4FAF7] mb-1">
              INTERNSHIP OFFERS
            </h3>
            <p className="text-xs sm:text-sm text-[#B9C5C0]">
              Internship opportunities provided for top performers.
            </p>
          </div>
          <div className="rounded-xl bg-[#18221E]/90 border border-[#00A86B]/30 p-6 text-left">
            <Award className="w-6 h-6 text-[#B5FFCE] mb-3" />
            <h3 className="font-display text-2xl tracking-wider text-[#F4FAF7] mb-1">
              FINALIST CERTIFICATES
            </h3>
            <p className="text-xs sm:text-sm text-[#B9C5C0]">
              Participation certificates provided to all participants shortlisted for the final phase.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
