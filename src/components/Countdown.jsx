import { motion } from 'framer-motion';
import { CheckCircle2, Radio, Zap, Settings2 } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventData';
import { useCountdown } from '../hooks/useCountdown';

export default function Countdown() {
  const { status, days, hours, minutes, seconds } = useCountdown(
    EVENT_CONFIG.eventStartDate,
    EVENT_CONFIG.eventEndDate
  );

  const units = [
    { label: 'DAYS', value: days },
    { label: 'HOURS', value: hours },
    { label: 'MINUTES', value: minutes },
    { label: 'SECONDS', value: seconds },
  ];

  return (
    <section className="relative py-20 sm:py-24 bg-[#06140E] border-y border-[#00A86B]/20 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,168,107,0.16),transparent_65%)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            TEMPORAL SYNCHRONIZATION // TIME STONE ARRAY
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase mb-4">
            THE CLOCK IS TICKING.
          </h2>
          <p className="font-tech text-xs sm:text-sm tracking-[0.25em] text-[#B9C5C0] uppercase mb-10">
            EVERY SECOND COUNTS. EVERY IDEA MATTERS.
          </p>
        </motion.div>

        {status === 'upcoming' && (
          <motion.div
            animate={{ boxShadow: ['0 0 14px rgba(57,255,136,0.2)', '0 0 28px rgba(57,255,136,0.55)', '0 0 14px rgba(57,255,136,0.2)'] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#030605] border border-[#39FF88]/65 text-[#B5FFCE] font-tech text-xs tracking-[0.18em] uppercase mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#39FF88] animate-ping" />
            <Zap className="w-4 h-4 text-[#39FF88]" />
            AVENGERS INITIATIVE ACTIVATED — COUNTDOWN TO 2 FEB 2027
          </motion.div>
        )}

        {status === 'live' && (
          <motion.div
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#030605] border border-[#39FF88] text-[#39FF88] font-tech text-xs tracking-[0.2em] uppercase mb-8 shadow-[0_0_24px_rgba(57,255,136,0.45)]"
          >
            <Radio className="w-4 h-4 animate-pulse" />
            MISSION IN PROGRESS — iCUBE 5.0 IS LIVE
          </motion.div>
        )}

        {status === 'completed' && (
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#030605] border border-[#00A86B]/55 text-[#B5FFCE] font-tech text-xs tracking-[0.2em] uppercase mb-8 shadow-[0_0_20px_rgba(0,168,107,0.25)]">
            <CheckCircle2 className="w-4 h-4 text-[#39FF88]" />
            MISSION ACCOMPLISHED — iCUBE 5.0 COMPLETED
          </div>
        )}

        {status === 'unconfigured' && (
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#030605] border border-[#B9C5C0]/30 text-[#B9C5C0] font-tech text-xs tracking-[0.2em] uppercase mb-8">
            <Settings2 className="w-4 h-4 text-[#B9C5C0]" />
            EVENT DATE CONFIGURABLE IN src/data/eventData.js
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative rounded-xl bg-[#18221E] border border-[#00A86B]/35 p-5 sm:p-7 shadow-[0_12px_36px_rgba(0,0,0,0.6)] overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#39FF88] to-transparent" />
              <div className="font-tech text-4xl sm:text-5xl md:text-6xl font-bold text-metallic tracking-wider tabular-nums drop-shadow-[0_0_16px_rgba(57,255,136,0.45)]">
                {unit.value}
              </div>
              <div className="font-tech text-[10px] sm:text-xs tracking-[0.28em] text-[#39FF88] mt-2 uppercase">
                {unit.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
