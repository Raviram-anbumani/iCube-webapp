import { motion } from 'framer-motion';

export default function LokiSceptreArtifact({ className = 'w-20 h-44' }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* Floating Emerald Energy Particles from Gem */}
      <motion.span
        animate={{ y: [-4, -22, -4], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity }}
        className="absolute top-6 w-2 h-2 rounded-full bg-[#39FF88] blur-[1px]"
      />
      <motion.span
        animate={{ y: [-2, -18, -2], x: [4, 12, 4], opacity: [0.2, 0.9, 0.2] }}
        transition={{ duration: 2.9, repeat: Infinity, delay: 0.4 }}
        className="absolute top-8 w-1.5 h-1.5 rounded-full bg-[#B5FFCE]"
      />

      <svg
        viewBox="0 0 120 240"
        className="w-full h-full drop-shadow-[0_0_22px_rgba(57,255,136,0.4)]"
        role="img"
        aria-label="Mystic Sceptre Artifact"
      >
        <defs>
          <linearGradient id="sceptreGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D9C782" />
            <stop offset="50%" stopColor="#93844E" />
            <stop offset="100%" stopColor="#423C24" />
          </linearGradient>
          <radialGradient id="sceptreGem" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#ECFFF4" />
            <stop offset="45%" stopColor="#39FF88" />
            <stop offset="100%" stopColor="#008F55" />
          </radialGradient>
        </defs>

        {/* Staff Shaft */}
        <rect
          x="56"
          y="95"
          width="8"
          height="135"
          rx="4"
          fill="url(#sceptreGold)"
          stroke="#B9C5C0"
          strokeWidth="0.8"
        />

        {/* Curved Blades Cradling the Gem */}
        <path
          d="M60 105 C28 96, 20 50, 42 18 C36 48, 42 74, 60 80"
          fill="url(#sceptreGold)"
          stroke="#39FF88"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <path
          d="M60 105 C92 96, 100 50, 78 18 C84 48, 78 74, 60 80"
          fill="url(#sceptreGold)"
          stroke="#39FF88"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Glowing Emerald Sceptre Gem */}
        <ellipse
          cx="60"
          cy="60"
          rx="14"
          ry="20"
          fill="url(#sceptreGem)"
          stroke="#B5FFCE"
          strokeWidth="1.5"
          style={{ filter: 'drop-shadow(0 0 14px #39FF88)' }}
        />
      </svg>
    </motion.div>
  );
}
