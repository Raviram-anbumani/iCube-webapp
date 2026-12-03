import { motion } from 'framer-motion';
import shieldImg from '../../assets/images/artifacts/shield-3d.png';

export default function VibraniumShieldArtifact({
  className = 'w-48 h-48',
  spinFast = false,
  showRipple = true,
}) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* Expanding Emerald Circumference Energy Ripples */}
      {showRipple && (
        <>
          <motion.div
            animate={{ scale: [0.88, 1.24], opacity: [0.65, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-2 rounded-full border-2 border-[#39FF88]/70 pointer-events-none"
          />
          <motion.div
            animate={{ scale: [0.92, 1.32], opacity: [0.4, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut', delay: 1.1 }}
            className="absolute inset-2 rounded-full border border-[#00A86B]/70 pointer-events-none"
          />
        </>
      )}

      {/* Subtle Ambient Emerald Rim Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-[#00A86B]/20 blur-2xl pointer-events-none"
      />

      {/* Photorealistic 3D Vibranium Shield */}
      <img
        src={shieldImg}
        alt="Vibranium Shield Artifact"
        className={`relative z-10 w-full h-full object-contain drop-shadow-[0_20px_42px_rgba(0,0,0,0.85)] ${
          spinFast ? 'animate-[spin_12s_linear_infinite]' : ''
        }`}
        draggable={false}
      />
    </motion.div>
  );
}
