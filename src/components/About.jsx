import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Atom, Users } from 'lucide-react';
import { ABOUT_ORGANIZERS } from '../data/eventData';
import ArcReactorArtifact from './artifacts/ArcReactorArtifact';

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, amount: 0.25 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#030605] vibranium-hex overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,168,107,0.12),transparent_68%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            ORIGIN OF THE INITIATIVE
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase">
            EVERY UNIVERSE BEGINS WITH AN IDEA.
          </h2>
        </motion.div>

        {/* Two Organizing Bodies + Central Pulsing Arc Reactor */}
        <div className="relative grid lg:grid-cols-11 gap-8 items-center">
          {/* Card 1: SVCE Science Club */}
          <motion.article
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 group relative rounded-2xl bg-[#18221E]/90 border border-[#00A86B]/30 hover:border-[#39FF88] p-7 sm:p-8 transition-all duration-300 shadow-[0_18px_48px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#39FF88] via-[#00A86B] to-transparent" />
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-lg bg-[#030605] border border-[#00A86B]/40 p-2 flex items-center justify-center shrink-0">
                  <img
                    src={ABOUT_ORGANIZERS[0].logo}
                    alt={ABOUT_ORGANIZERS[0].title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="font-tech text-[9px] tracking-[0.2em] text-[#39FF88] uppercase block mb-1">
                    {ABOUT_ORGANIZERS[0].badge}
                  </span>
                  <h3 className="font-display text-3xl tracking-wider text-[#F4FAF7]">
                    {ABOUT_ORGANIZERS[0].title}
                  </h3>
                </div>
              </div>
              <Atom className="w-5 h-5 text-[#39FF88]/70 shrink-0 hidden sm:block" />
            </div>
            <p className="text-sm text-[#B9C5C0] leading-relaxed">
              {ABOUT_ORGANIZERS[0].description}
            </p>
          </motion.article>

          {/* Centerpiece Arc Reactor + Emerald Energy Conduits */}
          <div className="lg:col-span-3 relative flex flex-col items-center justify-center py-4">
            {/* Horizontal connecting energy lines on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#39FF88]/80 via-[#00A86B] to-[#39FF88]/80 shadow-[0_0_12px_#39FF88]"
            />
            <motion.div
              animate={{ scale: inView ? [1, 1.05, 1] : 0.96 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 p-3 rounded-full bg-[#030605] border border-[#00A86B]/45 shadow-[0_0_45px_rgba(0,168,107,0.35)]"
            >
              <ArcReactorArtifact className="w-40 h-40 sm:w-44 sm:h-44" emeraldAura pulse={inView} />
            </motion.div>
            <span className="mt-3 font-tech text-[10px] tracking-[0.26em] text-[#39FF88] uppercase bg-[#030605]/90 px-3 py-1 rounded border border-[#00A86B]/40">
              CORE CONDUIT // ONLINE
            </span>
          </div>

          {/* Card 2: SVCE Student Council */}
          <motion.article
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 group relative rounded-2xl bg-[#18221E]/90 border border-[#00A86B]/30 hover:border-[#39FF88] p-7 sm:p-8 transition-all duration-300 shadow-[0_18px_48px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-l from-[#39FF88] via-[#00A86B] to-transparent" />
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-lg bg-[#030605] border border-[#00A86B]/40 p-2 flex items-center justify-center shrink-0">
                  <img
                    src={ABOUT_ORGANIZERS[1].logo}
                    alt={ABOUT_ORGANIZERS[1].title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="font-tech text-[9px] tracking-[0.2em] text-[#39FF88] uppercase block mb-1">
                    {ABOUT_ORGANIZERS[1].badge}
                  </span>
                  <h3 className="font-display text-3xl tracking-wider text-[#F4FAF7]">
                    {ABOUT_ORGANIZERS[1].title}
                  </h3>
                </div>
              </div>
              <Users className="w-5 h-5 text-[#39FF88]/70 shrink-0 hidden sm:block" />
            </div>
            <p className="text-sm text-[#B9C5C0] leading-relaxed">
              {ABOUT_ORGANIZERS[1].description}
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
