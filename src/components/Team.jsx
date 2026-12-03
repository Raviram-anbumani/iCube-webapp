import { motion } from 'framer-motion';
import { Instagram, Linkedin } from 'lucide-react';
import { SCIENCE_CLUB_TEAM } from '../data/teamData';

export function TeamCard({ member, idx }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (idx % 4) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl bg-[#18221E]/95 border border-[#00A86B]/30 hover:border-[#39FF88] p-6 text-center transition-all duration-300 shadow-[0_14px_40px_rgba(0,0,0,0.6)] overflow-hidden"
    >
      {/* Holographic Hover Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#39FF88]/0 via-[#00A86B]/5 to-[#39FF88]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#39FF88] to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />

      <div className="relative w-32 h-32 mx-auto mb-5 rounded-full p-1 bg-gradient-to-br from-[#39FF88] via-[#B9C5C0]/60 to-[#008F55] shadow-[0_0_24px_rgba(0,168,107,0.3)]">
        <div className="w-full h-full rounded-full overflow-hidden bg-[#030605]">
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </div>

      <h3 className="font-display text-2xl tracking-wider text-[#F4FAF7]">
        {member.name}
      </h3>
      <p className="font-tech text-[11px] tracking-[0.16em] text-[#39FF88] uppercase mt-1 mb-4">
        {member.role}
      </p>

      <div className="relative z-10 flex items-center justify-center gap-3">
        {member.instagram && (
          <a
            href={member.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} Instagram`}
            className="p-2 rounded-lg bg-[#030605] border border-[#00A86B]/30 hover:border-[#39FF88] text-[#B9C5C0] hover:text-[#39FF88] transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
        )}
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="p-2 rounded-lg bg-[#030605] border border-[#00A86B]/30 hover:border-[#39FF88] text-[#B9C5C0] hover:text-[#39FF88] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function Team() {
  return (
    <section
      id="team"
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
            AVENGERS INITIATIVE COMMAND TEAM // SVCE SCIENCE CLUB
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase mb-4">
            THE MINDS BEHIND THE MISSION
          </h2>
          <p className="text-sm sm:text-base text-[#B9C5C0]">
            Meet the dedicated individuals whose unwavering support and behind-the-scenes contributions are driving our event toward outstanding success.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SCIENCE_CLUB_TEAM.map((member, idx) => (
            <TeamCard key={member.id} member={member} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
