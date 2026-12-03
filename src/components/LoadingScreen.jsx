import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_ASSETS } from '../data/eventData';
import ArcReactorArtifact from './artifacts/ArcReactorArtifact';

export default function LoadingScreen({ onComplete }) {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const t1 = setTimeout(() => setStage(1), 180);
    const t2 = setTimeout(() => setStage(2), 520);
    const t3 = setTimeout(() => setStage(3), 900);

    const start = performance.now();
    const duration = 1450;
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setStage(4);
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 320);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030605] px-6 overflow-hidden"
        >
          {/* Emerging Emerald Energy Field */}
          <motion.div
            animate={{
              scale: stage >= 4 ? [1, 3.2] : stage >= 2 ? 1.15 : 0.7,
              opacity: stage >= 4 ? [0.7, 0] : stage >= 1 ? 0.55 : 0.15,
            }}
            transition={{ duration: 0.65 }}
            aria-hidden="true"
            className="absolute w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(57,255,136,0.45)_0%,rgba(0,168,107,0.18)_45%,transparent_70%)] blur-2xl pointer-events-none"
          />

          {/* Arc Reactor Assembly + iCUBE 5.0 Reveal */}
          <div className="relative flex items-center justify-center w-52 h-52 mb-7">
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -60 }}
              animate={{
                scale: stage >= 1 ? 1 : 0.5,
                opacity: stage >= 1 ? 1 : 0,
                rotate: 0,
              }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <ArcReactorArtifact className="w-52 h-52" emeraldAura pulse={stage >= 2} />
            </motion.div>

            {/* iCUBE 5.0 Logo Overlay */}
            <motion.img
              src={BRAND_ASSETS.icubeLogo}
              alt="iCUBE 5.0"
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{
                scale: stage >= 3 ? 1 : 0.7,
                opacity: stage >= 3 ? 1 : 0,
              }}
              transition={{ duration: 0.4 }}
              className="relative z-10 w-16 h-16 object-contain drop-shadow-[0_0_24px_rgba(57,255,136,0.85)]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-tech text-[11px] sm:text-xs tracking-[0.34em] text-[#B5FFCE] uppercase mb-3 text-center"
          >
            AVENGERS: DOOMSDAY // THE iCUBE INITIATIVE
          </motion.p>

          <div className="w-64 h-1.5 bg-[#18221E] rounded-full overflow-hidden border border-[#00A86B]/35">
            <div
              className="h-full bg-gradient-to-r from-[#008F55] via-[#00A86B] to-[#39FF88] transition-all duration-75"
              style={{
                width: `${progress}%`,
                boxShadow: '0 0 12px rgba(57, 255, 136, 0.85)',
              }}
            />
          </div>

          <span className="font-tech text-[11px] tracking-[0.25em] text-[#39FF88] mt-2.5">
            REACTOR OUTPUT {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
