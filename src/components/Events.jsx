import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  ExternalLink,
  FileText,
  BookOpen,
  ScrollText,
  ChevronDown,
  Search,
  X,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import innowelBg from '../assets/images/backgrounds/innowel-emerald-bg.jpg';
import idealiteBg from '../assets/images/backgrounds/idealite-emerald-bg.jpg';
import {
  EVENTS_DATA,
  EVENT_CONFIG,
  INNOWEL_PROBLEM_STATEMENTS,
} from '../data/eventData';
import MjolnirArtifact from './artifacts/MjolnirArtifact';
import VibraniumShieldArtifact from './artifacts/VibraniumShieldArtifact';

const EVENT_IMAGES = {
  innowel: innowelBg,
  'idea-o-lite': idealiteBg,
};

export default function Events() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  const [hoveredId, setHoveredId] = useState(null);
  const [psModalOpen, setPsModalOpen] = useState(false);
  const [openPsId, setOpenPsId] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStatements = INNOWEL_PROBLEM_STATEMENTS.filter(
    (ps) =>
      ps.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ps.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section
      id="events"
      ref={sectionRef}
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
            SELECT YOUR BATTLEFRONT
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase mb-3">
            CHOOSE YOUR MISSION
          </h2>
          <p className="font-tech text-xs sm:text-sm tracking-[0.2em] text-[#B9C5C0] uppercase">
            Two missions. One universe of possibilities.
          </p>
        </motion.div>

        {/* Two Artifact-Powered Mission Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {EVENTS_DATA.map((ev, idx) => {
            const isInnoWel = ev.id === 'innowel';
            const isHovered = hoveredId === ev.id;

            return (
              <motion.article
                key={ev.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                onMouseEnter={() => setHoveredId(ev.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative rounded-2xl bg-[#18221E]/95 border border-[#00A86B]/35 hover:border-[#39FF88] overflow-hidden shadow-[0_22px_65px_rgba(0,0,0,0.75)] flex flex-col transition-all duration-300"
              >
                {/* Visual Header + Artifact */}
                <div className="relative h-60 sm:h-68 overflow-hidden">
                  <img
                    src={EVENT_IMAGES[ev.id]}
                    alt={ev.fullName}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18221E] via-[#030605]/50 to-transparent" />

                  {/* Artifact Overlay */}
                  <div className="absolute right-4 bottom-2 pointer-events-none">
                    {isInnoWel ? (
                      <MjolnirArtifact
                        className="w-36 h-36 sm:w-44 sm:h-44"
                        strike={inView}
                        showLightning={isHovered || inView}
                      />
                    ) : (
                      <VibraniumShieldArtifact
                        className="w-36 h-36 sm:w-44 sm:h-44"
                        spinFast={isHovered}
                        showRipple={isHovered}
                      />
                    )}
                  </div>

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded bg-[#030605]/90 backdrop-blur-md border border-[#39FF88]/50 font-tech text-[10px] tracking-[0.2em] text-[#B5FFCE] uppercase">
                      {isInnoWel ? 'MJOLNIR PROTOCOL // 01' : 'SHIELD PROTOCOL // 02'}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-tech text-[11px] tracking-[0.18em] text-[#39FF88] uppercase block mb-2">
                      {ev.category}
                    </span>
                    <h3 className="font-display text-4xl sm:text-5xl tracking-wider text-[#F4FAF7] mb-4">
                      {ev.fullName}
                    </h3>
                    <p className="text-sm sm:text-base text-[#B9C5C0] leading-relaxed mb-6">
                      {ev.description}
                    </p>

                    <ul className="space-y-2.5 mb-7">
                      {ev.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B9C5C0]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#39FF88] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-5 border-t border-[#00A86B]/25">
                    <a
                      href={ev.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#00A86B] hover:bg-[#008F55] text-[#030605] font-tech text-xs font-bold tracking-[0.16em] uppercase transition-all shadow-[0_0_20px_rgba(57,255,136,0.45)] border border-[#39FF88]/60"
                    >
                      REGISTER
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={ev.abstractTemplateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#030605] hover:bg-[#003B29]/60 text-[#B5FFCE] border border-[#00A86B]/40 hover:border-[#39FF88] font-tech text-xs tracking-[0.14em] uppercase transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#39FF88]" />
                      ABSTRACT TEMPLATE
                    </a>

                    {ev.hasProblemStatements && (
                      <button
                        type="button"
                        onClick={() => setPsModalOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#030605] hover:bg-[#003B29]/60 text-[#B5FFCE] border border-[#39FF88]/50 hover:border-[#39FF88] font-tech text-xs tracking-[0.14em] uppercase transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#39FF88]" />
                        VIEW 30 PROBLEM STATEMENTS
                      </button>
                    )}

                    {ev.brochureUrl && (
                      <a
                        href={ev.brochureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#030605] hover:bg-[#003B29]/60 text-[#B9C5C0] border border-[#00A86B]/30 hover:border-[#39FF88] font-tech text-xs tracking-[0.14em] uppercase transition-colors"
                      >
                        <ScrollText className="w-3.5 h-3.5 text-[#B9C5C0]" />
                        BROCHURE
                      </a>
                    )}

                    {ev.rulebookUrl && (
                      <a
                        href={ev.rulebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#030605] hover:bg-[#003B29]/60 text-[#B9C5C0] border border-[#00A86B]/30 hover:border-[#39FF88] font-tech text-xs tracking-[0.14em] uppercase transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-[#B9C5C0]" />
                        RULE BOOK
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Global Brochure & Rule Book Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={EVENT_CONFIG.brochureUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#18221E] border border-[#00A86B]/40 hover:border-[#39FF88] font-tech text-xs tracking-[0.18em] text-[#B5FFCE] uppercase transition-all"
          >
            <ScrollText className="w-4 h-4 text-[#39FF88]" />
            DOWNLOAD OFFICIAL BROCHURE
          </a>
          <a
            href={EVENT_CONFIG.rulebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#18221E] border border-[#00A86B]/40 hover:border-[#39FF88] font-tech text-xs tracking-[0.18em] text-[#B5FFCE] uppercase transition-all"
          >
            <BookOpen className="w-4 h-4 text-[#39FF88]" />
            DOWNLOAD OFFICIAL RULE BOOK
          </a>
        </div>
      </div>

      {/* InnoWel Problem Statements Modal */}
      <AnimatePresence>
        {psModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
            onClick={() => setPsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[85vh] rounded-2xl bg-[#030605] border border-[#00A86B]/50 shadow-[0_24px_80px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden"
            >
              <div className="p-5 sm:p-6 border-b border-[#00A86B]/25 flex items-center justify-between gap-4">
                <div>
                  <span className="font-tech text-[10px] tracking-[0.25em] text-[#39FF88] uppercase block">
                    INNOWEL – INNOVATE FOR WELLBEING
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl tracking-wider text-metallic">
                    OFFICIAL PROBLEM STATEMENTS (30)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPsModalOpen(false)}
                  aria-label="Close problem statements"
                  className="p-2 rounded-lg bg-[#18221E] border border-[#00A86B]/30 text-[#B9C5C0] hover:text-[#39FF88] hover:border-[#39FF88]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-5 sm:px-6 py-3 bg-[#06140E] border-b border-[#00A86B]/20">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#B9C5C0]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search problem statements (e.g., AI, IoT, Healthcare, Blockchain)..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#18221E] border border-[#00A86B]/30 focus:border-[#39FF88] focus:outline-none text-sm text-[#F4FAF7] placeholder:text-[#B9C5C0]/45"
                  />
                </div>
              </div>

              <div className="p-5 sm:p-6 overflow-y-auto space-y-3">
                {filteredStatements.map((ps) => {
                  const isOpen = openPsId === ps.id;
                  return (
                    <div
                      key={ps.id}
                      className={`rounded-xl border transition-colors ${
                        isOpen
                          ? 'bg-[#18221E] border-[#39FF88]/70'
                          : 'bg-[#18221E]/50 border-[#00A86B]/25 hover:border-[#00A86B]/60'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenPsId(isOpen ? null : ps.id)}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
                      >
                        <span className="font-medium text-sm sm:text-base text-[#F4FAF7]">
                          {ps.title}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#39FF88] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs sm:text-sm text-[#B9C5C0] leading-relaxed border-t border-[#00A86B]/15 pt-3">
                          {ps.description}
                        </div>
                      )}
                    </div>
                  );
                })}
                {filteredStatements.length === 0 && (
                  <p className="text-center text-sm text-[#B9C5C0]/70 py-8">
                    No problem statements match "{searchQuery}".
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
