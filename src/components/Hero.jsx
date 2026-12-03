import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Calendar, ShieldAlert, Zap, Compass } from 'lucide-react';
import heroRiftBg from '../assets/images/backgrounds/hero-doomsday-rift.jpg';
import { EVENT_CONFIG } from '../data/eventData';
import MjolnirArtifact from './artifacts/MjolnirArtifact';
import VibraniumShieldArtifact from './artifacts/VibraniumShieldArtifact';
import ArcReactorArtifact from './artifacts/ArcReactorArtifact';
import { INFINITY_STONES } from './artifacts/InfinityStonesTracker';

const TITLE_CHARS = 'iCUBE'.split('');

export default function Hero() {
  const bgRef = useRef(null);
  const stageRef = useRef(null);
  const mjolnirLayerRef = useRef(null);
  const shieldLayerRef = useRef(null);
  const reactorLayerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced) return undefined;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    const applyParallax = () => {
      const scrollY = window.scrollY;
      if (bgRef.current) {
        const sy = Math.min(scrollY * 0.16, 120);
        bgRef.current.style.transform = `translate3d(${targetX * -8}px, ${sy + targetY * -8}px, 0) scale(1.06)`;
      }
      if (mjolnirLayerRef.current) {
        mjolnirLayerRef.current.style.transform = `translate3d(${targetX * 14}px, ${targetY * 12}px, 0)`;
      }
      if (shieldLayerRef.current) {
        shieldLayerRef.current.style.transform = `translate3d(${targetX * -12}px, ${targetY * -10}px, 0)`;
      }
      if (reactorLayerRef.current) {
        reactorLayerRef.current.style.transform = `translate3d(${targetX * 8}px, ${targetY * 8}px, 0)`;
      }
      rafId = null;
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(applyParallax);
      }
    };

    const onMouseMove = (e) => {
      if (isCoarse) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      scheduleUpdate();
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20 bg-[#030605]"
    >
      {/* Layer 1: Massive Multiverse Dimensional Rift Background */}
      <motion.div
        initial={{ scale: 1.12, opacity: 0.55 }}
        animate={{ scale: 1.06, opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${heroRiftBg})` }}
      />

      {/* Layer 2: Volumetric Depth Vignettes (keeps left typography razor sharp) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#030605]/95 via-[#030605]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#030605] via-transparent to-[#030605]/75"
      />

      {/* Layer 3: Rotating Rift Depth Rings on Right Half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] lg:right-[6%] top-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] lg:w-[660px] lg:h-[660px] opacity-40"
      >
        <div className="absolute inset-0 rounded-full border border-[#39FF88]/35 animate-spin-slow" />
        <div className="absolute inset-10 rounded-full border border-dashed border-[#00A86B]/55 animate-spin-reverse-slow" />
        <div className="absolute inset-24 rounded-full border border-[#B5FFCE]/20 animate-spin-slow" />
      </div>

      {/* Main Two-Column Cinematic Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* LEFT COLUMN — CONTENT */}
          <div className="lg:col-span-6 relative z-20">
            {/* Identification Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#00A86B]/55 bg-[#030605]/90 backdrop-blur-md mb-5 shadow-[0_0_22px_rgba(0,168,107,0.25)]"
            >
              <span className="h-2 w-2 rounded-full bg-[#39FF88] animate-pulse shadow-[0_0_10px_#39FF88]" />
              <span className="font-tech text-[10px] sm:text-xs tracking-[0.22em] text-[#B5FFCE] uppercase">
                SVCE SCIENCE CLUB × STUDENT COUNCIL
              </span>
            </motion.div>

            {/* Enormous Metallic Silver Typography + Glowing Emerald 5.0 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative mb-3"
            >
              <h1
                className="font-display text-7xl sm:text-8xl xl:text-[9.5rem] leading-[0.84] tracking-wider flex items-baseline flex-wrap gap-x-4"
                style={{
                  filter: 'drop-shadow(0 0 30px rgba(0, 168, 107, 0.45))',
                }}
              >
                <span className="flex">
                  {TITLE_CHARS.map((ch, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 38, scale: 0.88 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
                      className="inline-block text-metallic-sweep"
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.48 }}
                  className="text-[#39FF88] drop-shadow-[0_0_32px_rgba(57,255,136,0.85)]"
                >
                  5.0
                </motion.span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52 }}
              className="font-tech text-sm sm:text-base xl:text-lg tracking-[0.24em] text-[#B5FFCE] uppercase mb-2"
            >
              {EVENT_CONFIG.editionSubtitle}
            </motion.p>

            {/* Supporting Headline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.6 }}
              className="font-tech text-xs sm:text-sm tracking-[0.24em] text-[#39FF88] font-semibold uppercase mb-5 space-y-1"
            >
              <p>{EVENT_CONFIG.heroSubheading}</p>
              <p className="text-[#B9C5C0] text-[11px] sm:text-xs">{EVENT_CONFIG.tagline}</p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.68 }}
              className="max-w-xl text-sm sm:text-base text-[#B9C5C0] leading-relaxed mb-6"
            >
              <span className="text-[#F4FAF7] font-semibold block mb-1">
                {EVENT_CONFIG.doomsdayConcept}
              </span>
              A National Level Intercollegiate Technical Event where brilliant minds unite to challenge boundaries, engineer possibilities, and shape the future.
            </motion.p>

            {/* Event Details */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.76 }}
              className="flex flex-wrap items-center gap-3.5 text-xs sm:text-sm font-tech tracking-[0.14em] text-[#E6F4EE] mb-8"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-[#18221E]/90 border border-[#00A86B]/40">
                <MapPin className="w-4 h-4 text-[#39FF88]" />
                {EVENT_CONFIG.location}
              </span>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded bg-[#18221E]/90 border border-[#00A86B]/40">
                <Calendar className="w-4 h-4 text-[#39FF88]" />
                {EVENT_CONFIG.datesDisplay}
              </span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.84 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('events')}
                className="group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-3.5 rounded bg-[#00A86B] hover:bg-[#008F55] text-[#030605] font-tech text-xs sm:text-sm font-bold tracking-[0.18em] uppercase transition-all shadow-[0_0_28px_rgba(57,255,136,0.5)] hover:shadow-[0_0_42px_rgba(57,255,136,0.85)] border border-[#39FF88]"
              >
                <span className="absolute inset-0 bg-white/25 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                <Zap className="w-4 h-4" />
                JOIN THE INITIATIVE
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded bg-[#18221E]/90 hover:bg-[#003B29]/80 text-[#B5FFCE] font-tech text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase transition-all border border-[#00A86B]/45 hover:border-[#39FF88] backdrop-blur-md"
              >
                <Compass className="w-4 h-4 text-[#39FF88]" />
                EXPLORE THE MISSION
              </button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN — CINEMATIC ARTIFACTS & COMMAND STAGE */}
          <div ref={stageRef} className="lg:col-span-6 relative z-10 flex flex-col items-center">
            {/* 3D Artifact Composition Stage (Every artifact 100% inside bounds) */}
            <div className="relative w-full h-[340px] sm:h-[430px] lg:h-[470px] max-w-[560px] mx-auto">
              {/* Green Lightning Energy Conduit Connecting Artifacts */}
              <svg
                viewBox="0 0 560 470"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none animate-lightning z-10"
              >
                <path
                  d="M115 225 L230 165 L285 180 L385 105"
                  fill="none"
                  stroke="#39FF88"
                  strokeWidth="2"
                  strokeOpacity="0.7"
                  style={{ filter: 'drop-shadow(0 0 10px #39FF88)' }}
                />
                <path
                  d="M125 235 L235 285 L290 275 L395 340"
                  fill="none"
                  stroke="#00A86B"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                  style={{ filter: 'drop-shadow(0 0 10px #00A86B)' }}
                />
                <path
                  d="M405 130 L430 225 L405 315"
                  fill="none"
                  stroke="#B5FFCE"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
              </svg>

              {/* Subtle Infinity Stone Energy Motes */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2.5 absolute top-3 left-4 z-20 px-3 py-1.5 rounded-full bg-[#030605]/75 border border-[#00A86B]/30 backdrop-blur-md"
              >
                {INFINITY_STONES.map((stone) => (
                  <span
                    key={stone.id}
                    className="w-2.5 h-2.5 rounded-full animate-pulse"
                    style={{
                      backgroundColor: stone.color,
                      boxShadow: `0 0 10px ${stone.glow}`,
                    }}
                    title={stone.name}
                  />
                ))}
              </div>

              {/* 1. IRON MAN ARC REACTOR — Prominent Left-Center Bridge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                ref={reactorLayerRef}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20"
              >
                <ArcReactorArtifact
                  className="w-32 h-32 sm:w-44 sm:h-44 lg:w-48 lg:h-48"
                  emeraldAura
                  pulse
                />
              </motion.div>

              {/* 2. THOR'S MJOLNIR — Upper-Right Area, 100% Visible */}
              <motion.div
                initial={{ opacity: 0, y: -28, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.45 }}
                ref={mjolnirLayerRef}
                className="absolute right-3 sm:right-6 top-2 sm:top-4 z-20"
              >
                <MjolnirArtifact
                  className="w-36 h-36 sm:w-48 sm:h-48 lg:w-52 lg:h-52"
                  showLightning
                />
              </motion.div>

              {/* 3. CAPTAIN AMERICA'S SHIELD — Lower-Right Foreground, 100% Uncropped */}
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.6 }}
                ref={shieldLayerRef}
                className="absolute right-2 sm:right-5 bottom-2 sm:bottom-3 z-30"
              >
                <VibraniumShieldArtifact
                  className="w-36 h-36 sm:w-48 sm:h-48 lg:w-52 lg:h-52"
                  showRipple
                />
              </motion.div>
            </div>

            {/* Sleek Avengers Command HUD Below Artifact Stage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.75 }}
              className="w-full max-w-[520px] mt-4 rounded-xl bg-[#030605]/85 backdrop-blur-xl border border-[#00A86B]/45 p-4 sm:p-5 shadow-[0_14px_45px_rgba(0,0,0,0.85)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#39FF88] via-[#00A86B] to-transparent" />
              <div className="flex items-center justify-between mb-3">
                <span className="font-tech text-[10px] tracking-[0.25em] text-[#B9C5C0] uppercase">
                  DOOMSDAY COMMAND INTERFACE
                </span>
                <ShieldAlert className="w-4 h-4 text-[#39FF88]" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-tech text-[10px] sm:text-[11px]">
                <div className="border-l-2 border-[#39FF88] pl-2.5">
                  <span className="text-[#B9C5C0]/70 block">AVENGERS INITIATIVE</span>
                  <span className="text-[#39FF88] font-bold tracking-wider">ACTIVATED</span>
                </div>
                <div className="border-l-2 border-[#00A86B] pl-2.5">
                  <span className="text-[#B9C5C0]/70 block">MISSION</span>
                  <span className="text-[#F4FAF7] font-bold tracking-wider">iCUBE 5.0</span>
                </div>
                <div className="border-l-2 border-[#39FF88] pl-2.5">
                  <span className="text-[#B9C5C0]/70 block">THREAT LEVEL</span>
                  <span className="text-[#39FF88] font-bold tracking-wider">DOOMSDAY</span>
                </div>
                <div className="border-l-2 border-[#B5FFCE] pl-2.5">
                  <span className="text-[#B9C5C0]/70 block">STATUS</span>
                  <span className="text-[#B5FFCE] font-bold tracking-wider">READY</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[#B9C5C0] hover:text-[#39FF88] transition-colors"
      >
        <span className="font-tech text-[9px] tracking-[0.3em] uppercase">INITIATE DESCENT</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-[#39FF88]" />
        </motion.div>
      </button>
    </section>
  );
}
