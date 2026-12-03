import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { TITLE_SPONSORS, ASSOCIATE_SPONSORS } from '../data/sponsorData';

function SponsorCard({ sponsor, isTitle = false }) {
  const inner = (
    <div
      className={`group relative rounded-2xl bg-[#18221E]/95 border border-[#00A86B]/30 hover:border-[#39FF88] p-6 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-[0_14px_40px_rgba(0,0,0,0.6)] overflow-hidden ${
        isTitle ? 'min-h-[185px] max-w-md mx-auto' : 'min-h-[165px]'
      }`}
    >
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00A86B] to-transparent group-hover:via-[#39FF88] transition-all" />
      <div className="h-20 w-full flex items-center justify-center mb-4 p-2 rounded-lg bg-white/95 shadow-inner">
        <img
          src={sponsor.logo}
          alt={sponsor.name}
          loading="lazy"
          decoding="async"
          className="max-h-16 max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="flex items-center gap-1.5 font-tech text-xs tracking-[0.14em] text-[#B5FFCE] uppercase">
        <span>{sponsor.name}</span>
        {sponsor.url && (
          <ExternalLink className="w-3 h-3 text-[#39FF88] opacity-75 group-hover:opacity-100" />
        )}
      </div>
    </div>
  );

  if (sponsor.url) {
    return (
      <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className="block">
        {inner}
      </a>
    );
  }
  return inner;
}

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      className="relative py-24 sm:py-32 bg-[#030605] vibranium-hex overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            STRATEGIC ALLIES SUPPORTING THE INITIATIVE
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase mb-4">
            POWERED BY OUR ALLIES
          </h2>
          <p className="text-sm sm:text-base text-[#B9C5C0]">
            Our plethora of amazing sponsors stand out splendidly with their full and invaluable support.
          </p>
        </motion.div>

        <div className="mb-14">
          <h3 className="font-tech text-xs tracking-[0.28em] text-[#B9C5C0] uppercase text-center mb-6">
            TITLE <span className="text-[#39FF88]">SPONSOR</span>
          </h3>
          {TITLE_SPONSORS.map((s) => (
            <SponsorCard key={s.id} sponsor={s} isTitle />
          ))}
        </div>

        <div>
          <h3 className="font-tech text-xs tracking-[0.28em] text-[#B9C5C0] uppercase text-center mb-6">
            ASSOCIATE <span className="text-[#39FF88]">SPONSORS</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ASSOCIATE_SPONSORS.map((s) => (
              <SponsorCard key={s.id} sponsor={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
