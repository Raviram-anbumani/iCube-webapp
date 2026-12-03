import { motion } from 'framer-motion';
import { BRAND_ASSETS } from '../data/eventData';
import { STUDENT_COUNCIL_TEAM } from '../data/teamData';
import { TeamCard } from './Team';

export default function StudentCouncil() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#06140E] border-y border-[#00A86B]/20 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#030605] border border-[#00A86B]/40 p-2 flex items-center justify-center shadow-[0_0_24px_rgba(0,168,107,0.25)]">
            <img
              src={BRAND_ASSETS.studentCouncilLogo}
              alt="SVCE Student Council"
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase block mb-3">
            STRATEGIC COMMAND // SVCE STUDENT COUNCIL
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase mb-4">
            THE LEADERS OF THE UNIVERSE
          </h2>
          <p className="text-sm sm:text-base text-[#B9C5C0]">
            The Student Council members represent the voice of our students, coordinating activities, supporting events, and ensuring smooth functioning across all student-led initiatives.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STUDENT_COUNCIL_TEAM.map((member, idx) => (
            <TeamCard key={member.id} member={member} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
