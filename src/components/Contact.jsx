import { motion } from 'framer-motion';
import { Calendar, Mail, MapPin, Phone, Instagram, Linkedin, ExternalLink, Radio } from 'lucide-react';
import { CONTACT_PERSONS, EVENT_CONFIG } from '../data/eventData';
import ArcReactorArtifact from './artifacts/ArcReactorArtifact';

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#06140E] border-t border-[#00A86B]/25 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(57,255,136,0.14),transparent_65%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          {/* Rotating Holographic Arc Reactor Transmission Hub */}
          <div className="relative w-28 h-28 mx-auto mb-5 flex items-center justify-center">
            <ArcReactorArtifact className="w-28 h-28" emeraldAura pulse />
          </div>

          <span className="inline-flex items-center gap-2 font-tech text-xs tracking-[0.32em] text-[#39FF88] uppercase mb-3">
            <Radio className="w-4 h-4 animate-pulse" />
            COMMUNICATIONS COMMAND CENTER
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl tracking-wider text-metallic uppercase mb-3">
            THE MISSION DOESN'T END HERE
          </h2>
          <p className="text-sm sm:text-base text-[#B9C5C0]">
            Need assistance? Establish a connection with our team.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="rounded-xl bg-[#18221E]/95 border border-[#00A86B]/30 p-6">
            <Calendar className="w-6 h-6 text-[#39FF88] mb-3" />
            <span className="font-tech text-[10px] tracking-[0.22em] text-[#B9C5C0]/75 uppercase block mb-1">
              DATES
            </span>
            <p className="font-medium text-base text-[#F4FAF7]">
              {EVENT_CONFIG.datesFull}
            </p>
          </div>

          <a
            href={`mailto:${EVENT_CONFIG.email}`}
            className="group rounded-xl bg-[#18221E]/95 border border-[#00A86B]/30 hover:border-[#39FF88] p-6 transition-colors"
          >
            <Mail className="w-6 h-6 text-[#39FF88] mb-3" />
            <span className="font-tech text-[10px] tracking-[0.22em] text-[#B9C5C0]/75 uppercase block mb-1">
              ENCRYPTED EMAIL
            </span>
            <p className="font-medium text-base text-[#F4FAF7] group-hover:text-[#39FF88] transition-colors">
              {EVENT_CONFIG.email}
            </p>
          </a>

          <a
            href={EVENT_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl bg-[#18221E]/95 border border-[#00A86B]/30 hover:border-[#39FF88] p-6 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <MapPin className="w-6 h-6 text-[#39FF88]" />
              <ExternalLink className="w-4 h-4 text-[#B9C5C0]/60 group-hover:text-[#39FF88]" />
            </div>
            <span className="font-tech text-[10px] tracking-[0.22em] text-[#B9C5C0]/75 uppercase block mb-1">
              COMMAND COORDINATES
            </span>
            <p className="font-medium text-base text-[#F4FAF7]">
              {EVENT_CONFIG.locationFull}
            </p>
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {CONTACT_PERSONS.map((person) => (
            <a
              key={person.name}
              href={person.tel}
              className="group rounded-xl bg-[#18221E]/90 border border-[#00A86B]/30 hover:border-[#39FF88] p-6 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-tech text-[10px] tracking-[0.2em] text-[#39FF88] uppercase">
                  OPEN CHANNEL
                </span>
                <Phone className="w-4 h-4 text-[#39FF88] group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="font-display text-2xl tracking-wider text-[#F4FAF7]">
                {person.name}
              </h3>
              <p className="text-xs text-[#B9C5C0]/80 mb-3">{person.role}</p>
              <p className="font-tech text-xs tracking-wider text-[#39FF88]">
                {person.phone}
              </p>
            </a>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={EVENT_CONFIG.social.linkedinScienceClub}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#18221E] border border-[#00A86B]/35 hover:border-[#39FF88] text-xs font-tech tracking-[0.15em] text-[#B5FFCE] uppercase transition-colors"
          >
            <Linkedin className="w-4 h-4 text-[#39FF88]" />
            LinkedIn – svce-science-club
          </a>
          <a
            href={EVENT_CONFIG.social.instagramStudentCouncil}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#18221E] border border-[#00A86B]/35 hover:border-[#39FF88] text-xs font-tech tracking-[0.15em] text-[#B5FFCE] uppercase transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#39FF88]" />
            Instagram – Student Council
          </a>
          <a
            href={EVENT_CONFIG.social.instagramIcube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#18221E] border border-[#00A86B]/35 hover:border-[#39FF88] text-xs font-tech tracking-[0.15em] text-[#B5FFCE] uppercase transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#39FF88]" />
            Instagram – iCUBE
          </a>
        </div>
      </div>
    </section>
  );
}
