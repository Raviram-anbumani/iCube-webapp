import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ExternalLink } from 'lucide-react';
import { BRAND_ASSETS, EVENT_CONFIG } from '../data/eventData';

const NAV_ITEMS = [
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

export default function Navbar({ scrolled }) {
  const [activeSection, setActiveSection] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#030605]/92 backdrop-blur-xl border-b border-[#00A86B]/25 shadow-[0_8px_32px_rgba(0,0,0,0.75)] py-3'
            : 'bg-gradient-to-b from-[#030605]/90 via-[#030605]/45 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left Branding with Subtle Arc Reactor Ring */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group shrink-0"
          >
            <img
              src={BRAND_ASSETS.svceLogo}
              alt="SVCE Logo"
              className="h-9 w-auto object-contain brightness-110"
            />
            <span className="h-6 w-px bg-[#00A86B]/30 hidden sm:block" />
            <div className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center w-10 h-10">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-[#39FF88]/60 border-dashed animate-spin-slow"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-1 rounded-full border border-cyan-300/45 animate-pulse"
                />
                <img
                  src={BRAND_ASSETS.icubeLogo}
                  alt="iCUBE 5.0"
                  className="relative z-10 h-7 w-7 object-contain drop-shadow-[0_0_10px_rgba(57,255,136,0.65)] group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="leading-none">
                <span className="font-display text-xl tracking-wider text-metallic block">
                  iCUBE <span className="text-[#39FF88]">5.0</span>
                </span>
                <span className="font-tech text-[9px] tracking-[0.22em] text-[#B5FFCE]/75 uppercase hidden sm:block">
                  DOOMSDAY INITIATIVE
                </span>
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`relative px-2.5 py-1.5 font-tech text-[11px] tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-[#B5FFCE]'
                      : 'text-[#B9C5C0]/80 hover:text-[#B5FFCE]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveIndicator"
                      className="absolute left-2 right-2 -bottom-0.5 h-[2px] bg-[#39FF88] shadow-[0_0_10px_#39FF88]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={EVENT_CONFIG.primaryRegisterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded bg-[#00A86B] hover:bg-[#008F55] text-[#030605] font-tech text-[11px] font-bold tracking-[0.16em] uppercase transition-all shadow-[0_0_22px_rgba(57,255,136,0.45)] hover:shadow-[0_0_32px_rgba(57,255,136,0.8)] border border-[#39FF88]/60"
            >
              REGISTER NOW
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="xl:hidden p-2 rounded-md border border-[#00A86B]/35 bg-[#18221E]/85 text-[#B5FFCE] hover:border-[#39FF88] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Cinematic Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] bg-[#030605]/96 backdrop-blur-2xl vibranium-hex flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={BRAND_ASSETS.icubeLogo}
                  alt="iCUBE 5.0"
                  className="h-8 w-8 object-contain"
                />
                <span className="font-display text-2xl tracking-wider text-metallic">
                  iCUBE <span className="text-[#39FF88]">5.0</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-md border border-[#00A86B]/40 bg-[#18221E] text-[#B5FFCE] hover:border-[#39FF88]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-8" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`font-display text-4xl tracking-wider py-1 border-b border-[#00A86B]/15 flex items-center justify-between ${
                    activeSection === item.href
                      ? 'text-[#39FF88]'
                      : 'text-[#B9C5C0] hover:text-[#39FF88]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-tech text-xs text-[#00A86B]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#00A86B]/20">
              <a
                href={EVENT_CONFIG.primaryRegisterUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#00A86B] text-[#030605] font-tech text-xs font-bold tracking-[0.2em] uppercase shadow-[0_0_24px_rgba(57,255,136,0.5)]"
              >
                REGISTER NOW
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
