import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Shield } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faqData';

export default function FAQ() {
  const [openId, setOpenId] = useState(1);

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-32 bg-[#030605] vibranium-hex overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            MISSION-CONTROL BRIEFING // FAQ
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase mb-3">
            MISSION INTELLIGENCE
          </h2>
          <p className="text-sm sm:text-base text-[#B9C5C0]">
            Everything you need to know before entering the battlefield.
          </p>
        </motion.div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#18221E] border-[#39FF88]/75 shadow-[0_0_26px_rgba(57,255,136,0.18)]'
                    : 'bg-[#18221E]/60 border-[#00A86B]/25 hover:border-[#00A86B]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`relative w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#00A86B] text-[#030605] shadow-[0_0_16px_rgba(57,255,136,0.6)]'
                          : 'bg-[#030605] text-[#39FF88] border border-[#00A86B]/40'
                      }`}
                    >
                      <Shield className="w-5 h-5" />
                      <span className="sr-only">{item.id}</span>
                    </div>
                    <div>
                      <span className="font-tech text-[10px] tracking-[0.2em] text-[#39FF88] block mb-0.5">
                        FILE #{String(item.id).padStart(2, '0')}
                      </span>
                      <span className="font-medium text-sm sm:text-base text-[#F4FAF7]">
                        {item.question}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#39FF88] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-2 pl-[4.75rem] text-xs sm:text-sm text-[#B9C5C0] leading-relaxed border-t border-[#00A86B]/20">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
