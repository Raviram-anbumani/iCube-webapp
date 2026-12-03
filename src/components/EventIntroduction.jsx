import { motion } from 'framer-motion';
import { Lightbulb, Cpu, Microscope, ArrowDown } from 'lucide-react';
import { CORE_PRINCIPLES } from '../data/eventData';
import LokiSceptreArtifact from './artifacts/LokiSceptreArtifact';

const ICONS = {
  ideate: Lightbulb,
  innovate: Cpu,
  investigate: Microscope,
};

export default function EventIntroduction() {
  return (
    <section className="relative py-24 bg-[#06140E] border-y border-[#00A86B]/20 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(57,255,136,0.08),transparent_65%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            WHY iCUBE 5.0?
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase">
            THREE PRINCIPLES. ONE MISSION.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-14">
          {CORE_PRINCIPLES.map((item, idx) => {
            const Icon = ICONS[item.id] || Lightbulb;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl bg-[#18221E]/85 border border-[#00A86B]/30 hover:border-[#39FF88] p-7 transition-all duration-300 shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-lg bg-[#00A86B]/15 border border-[#39FF88]/40 flex items-center justify-center text-[#39FF88] group-hover:bg-[#00A86B] group-hover:text-[#030605] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-tech text-2xl font-bold text-[#B9C5C0]/20 group-hover:text-[#39FF88]/50 transition-colors">
                    {item.number}
                  </span>
                </div>

                <h3 className="font-display text-3xl tracking-wider text-[#F4FAF7] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#B9C5C0] leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-6 h-[2px] w-12 bg-[#39FF88]/60 group-hover:w-full transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>

        {/* Sceptre Emerald Energy Transition + Shortlisting Rules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto rounded-2xl bg-[#030605]/85 border border-[#00A86B]/35 p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6"
        >
          <div className="shrink-0">
            <LokiSceptreArtifact className="w-16 h-32" />
          </div>
          <div className="text-center md:text-left">
            <span className="font-tech text-[10px] tracking-[0.26em] text-[#39FF88] uppercase block mb-2">
              EVALUATION PROTOCOL
            </span>
            <p className="text-sm sm:text-base text-[#B9C5C0] leading-relaxed">
              Participants will be shortlisted for the preliminary round under each category based on the abstract submitted. Based on the presentation, participants will be shortlisted for the final round where they need to present their complete work in front of the panel of Judges.
            </p>
            <a
              href="#events"
              className="inline-flex items-center gap-2 mt-4 font-tech text-xs tracking-[0.22em] text-[#39FF88] hover:text-[#B5FFCE] uppercase transition-colors"
            >
              DEPLOY TO BATTLEFRONTS
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
