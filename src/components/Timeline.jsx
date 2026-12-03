import { motion } from 'framer-motion';
import { CheckCircle2, Clock } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/eventData';
import { INFINITY_STONES, InfinityStoneGem } from './artifacts/InfinityStonesTracker';

export default function Timeline() {
  const now = Date.now();

  return (
    <section
      id="timeline"
      className="relative py-24 sm:py-32 bg-[#030605] vibranium-hex overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            SIX INFINITY NODES // MISSION PROTOCOL
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase">
            THE ROAD TO THE FINALE
          </h2>
        </motion.div>

        <div className="relative">
          {/* Glowing Emerald Spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-1/2 bg-gradient-to-b from-[#39FF88] via-[#00A86B] to-[#003B29]"
            style={{ boxShadow: '0 0 14px rgba(57, 255, 136, 0.4)' }}
          />

          <div className="space-y-12">
            {TIMELINE_MILESTONES.map((item, idx) => {
              const stone = INFINITY_STONES[idx % INFINITY_STONES.length];
              const isLeft = idx % 2 === 0;
              const isCompleted = new Date(item.isoDate).getTime() <= now;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div
                    className={`w-full md:w-[calc(50%-2.75rem)] pl-14 md:pl-0 ${
                      isLeft ? 'md:pr-4' : 'md:pl-4'
                    }`}
                  >
                    <div className="group rounded-2xl bg-[#18221E]/95 border border-[#00A86B]/35 hover:border-[#39FF88] p-6 sm:p-7 shadow-[0_14px_40px_rgba(0,0,0,0.6)] transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-tech text-[11px] tracking-[0.22em] text-[#39FF88] font-semibold uppercase">
                          {item.phase} · {stone.name}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-tech text-[10px] tracking-[0.15em] uppercase ${
                            isCompleted
                              ? 'bg-[#00A86B]/20 text-[#39FF88] border border-[#39FF88]/40'
                              : 'bg-[#030605] text-[#B9C5C0] border border-[#00A86B]/30'
                          }`}
                        >
                          {isCompleted ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              COMPLETED
                            </>
                          ) : (
                            <>
                              <Clock className="w-3 h-3" />
                              UPCOMING
                            </>
                          )}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl sm:text-4xl tracking-wider text-[#F4FAF7] mb-1">
                        {item.title}
                      </h3>
                      <p className="font-tech text-xs tracking-[0.18em] text-[#B5FFCE]/90 mb-3">
                        {item.date}
                      </p>
                      <p className="text-sm text-[#B9C5C0] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Infinity Stone Center Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10">
                    <div
                      className="w-12 h-12 rounded-full bg-[#030605] border-2 border-[#00A86B] flex items-center justify-center shadow-[0_0_24px_rgba(0,168,107,0.5)]"
                      style={{ borderColor: stone.color }}
                    >
                      <InfinityStoneGem stone={stone} active size="md" />
                    </div>
                  </div>

                  <div className="hidden md:block md:w-[calc(50%-2.75rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
