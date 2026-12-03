import { Mail, Instagram, Linkedin } from 'lucide-react';
import { BRAND_ASSETS, EVENT_CONFIG } from '../data/eventData';

const QUICK_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EVENTS', href: '#events' },
  { label: 'TIMELINE', href: '#timeline' },
  { label: 'PRIZES', href: '#prizes' },
  { label: 'OUR TEAM', href: '#team' },
  { label: 'SPONSORS', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#030605] border-t border-[#00A86B]/25 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-10 border-b border-[#00A86B]/20">
          <div className="flex flex-wrap items-center justify-center gap-5">
            <img src={BRAND_ASSETS.svceLogo} alt="SVCE" className="h-10 w-auto object-contain" />
            <img src={BRAND_ASSETS.scienceClubLogo} alt="SVCE Science Club" className="h-10 w-auto object-contain" />
            <img src={BRAND_ASSETS.studentCouncilLogo} alt="SVCE Student Council" className="h-10 w-auto object-contain" />
            <div className="flex items-center gap-2 pl-2 border-l border-[#00A86B]/30">
              <img src={BRAND_ASSETS.icubeLogo} alt="iCUBE 5.0" className="h-9 w-9 object-contain" />
              <span className="font-display text-2xl tracking-wider text-metallic">
                iCUBE <span className="text-[#39FF88]">5.0</span>
              </span>
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2" aria-label="Footer Navigation">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-tech text-[11px] tracking-[0.16em] text-[#B9C5C0]/80 hover:text-[#39FF88] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${EVENT_CONFIG.email}`}
              aria-label="Email iCUBE"
              className="p-2.5 rounded-lg bg-[#18221E] border border-[#00A86B]/30 hover:border-[#39FF88] text-[#B9C5C0] hover:text-[#39FF88] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={EVENT_CONFIG.social.linkedinScienceClub}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SVCE Science Club LinkedIn"
              className="p-2.5 rounded-lg bg-[#18221E] border border-[#00A86B]/30 hover:border-[#39FF88] text-[#B9C5C0] hover:text-[#39FF88] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={EVENT_CONFIG.social.instagramIcube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="iCUBE Instagram"
              className="p-2.5 rounded-lg bg-[#18221E] border border-[#00A86B]/30 hover:border-[#39FF88] text-[#B9C5C0] hover:text-[#39FF88] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs text-[#B9C5C0]/75">
            © 2026 Science Club, SVCE. All Rights Reserved.
          </p>
          <p className="font-tech text-[11px] tracking-[0.24em] text-[#39FF88] uppercase">
            ONE UNIVERSE. INFINITE POSSIBILITIES. ONE MISSION.
          </p>
        </div>
      </div>
    </footer>
  );
}
