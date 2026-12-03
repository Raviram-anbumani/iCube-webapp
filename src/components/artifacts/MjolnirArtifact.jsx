import { motion } from 'framer-motion';
import mjolnirImg from '../../assets/images/artifacts/mjolnir-3d.png';

export default function MjolnirArtifact({
  className = 'w-44 h-44',
  strike = false,
  showLightning = true,
}) {
  return (
    <motion.div
      animate={
        strike
          ? { y: [-24, 6, 0], rotate: [-12, 4, 0] }
          : { y: [0, -14, 0], rotate: [-2.5, 2.5, -2.5] }
      }
      transition={
        strike
          ? { duration: 0.55, ease: 'easeOut' }
          : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
      }
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* Ambient Emerald Storm Glow */}
      {showLightning && (
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full bg-[#39FF88]/20 blur-2xl animate-pulse pointer-events-none"
        />
      )}

      {/* Crackling Emerald Lightning Bolts */}
      {showLightning && (
        <svg
          viewBox="0 0 240 240"
          className="absolute -inset-3 w-[calc(100%+1.5rem)] h-[calc(100%+1.5rem)] pointer-events-none animate-lightning z-20"
          aria-hidden="true"
        >
          <path
            d="M22 48 L58 72 L42 88 L82 112"
            fill="none"
            stroke="#39FF88"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 10px #39FF88)' }}
          />
          <path
            d="M214 38 L174 68 L192 84 L156 112"
            fill="none"
            stroke="#00A86B"
            strokeWidth="2.2"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 10px #00A86B)' }}
          />
          <path
            d="M46 186 L82 154 L70 142 L106 118"
            fill="none"
            stroke="#B5FFCE"
            strokeWidth="1.8"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 8px #39FF88)' }}
          />
        </svg>
      )}

      {/* Photorealistic 3D Forged Uru Warhammer */}
      <img
        src={mjolnirImg}
        alt="Forged Uru Warhammer Artifact"
        className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_36px_rgba(0,168,107,0.45)]"
        draggable={false}
      />
    </motion.div>
  );
}
