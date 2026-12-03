import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WINNER_IMAGES } from '../data/eventData';

export default function Winners() {
  const scrollRef = useRef(null);

  const scrollByAmount = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir * 360,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#06140E] border-y border-[#00A86B]/20 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(57,255,136,0.12),transparent_60%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            HALL OF LEGENDS // PREVIOUS EDITION WINNERS
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase">
            LEGENDS WHO MADE HISTORY
          </h2>
        </motion.div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Previous winner images"
            className="p-3 rounded-lg bg-[#18221E] border border-[#00A86B]/40 hover:border-[#39FF88] text-[#B5FFCE] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Next winner images"
            className="p-3 rounded-lg bg-[#18221E] border border-[#00A86B]/40 hover:border-[#39FF88] text-[#B5FFCE] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="marquee-wrapper relative z-10 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8"
      >
        <div className="animate-marquee flex gap-6 w-max py-2">
          {[...WINNER_IMAGES, ...WINNER_IMAGES].map((img, i) => (
            <div
              key={`${img.id}-${i}`}
              className="group relative w-[280px] sm:w-[340px] h-[220px] sm:h-[250px] shrink-0 rounded-xl overflow-hidden bg-[#18221E] border border-[#00A86B]/35 hover:border-[#39FF88] shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030605]/85 via-transparent to-transparent opacity-75" />
              <span className="absolute bottom-3 left-4 font-tech text-[10px] tracking-[0.22em] text-[#B5FFCE] uppercase">
                ARCHIVE // #{String(img.id).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
