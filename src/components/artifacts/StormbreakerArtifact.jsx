import { motion } from 'framer-motion';

export default function StormbreakerArtifact({ className = 'w-52 h-52' }) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0], rotate: [2, -2, 2] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className={`relative select-none ${className}`}
    >
      {/* Emerald Lightning Arcs */}
      <svg
        viewBox="0 0 240 240"
        className="absolute inset-0 w-full h-full pointer-events-none animate-lightning"
        aria-hidden="true"
      >
        <path
          d="M42 52 L74 75 L60 90 L98 112"
          fill="none"
          stroke="#39FF88"
          strokeWidth="2.2"
          style={{ filter: 'drop-shadow(0 0 8px #39FF88)' }}
        />
        <path
          d="M196 68 L164 88 L178 104 L144 122"
          fill="none"
          stroke="#00A86B"
          strokeWidth="2"
          style={{ filter: 'drop-shadow(0 0 8px #00A86B)' }}
        />
      </svg>

      <svg
        viewBox="0 0 240 240"
        className="w-full h-full drop-shadow-[0_14px_30px_rgba(0,168,107,0.4)]"
        role="img"
        aria-label="Stormbreaker Axe Artifact"
      >
        <defs>
          <linearGradient id="axeMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6EFEA" />
            <stop offset="50%" stopColor="#7C8D85" />
            <stop offset="100%" stopColor="#1D2824" />
          </linearGradient>
          <linearGradient id="handleWood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#26211A" />
            <stop offset="50%" stopColor="#524638" />
            <stop offset="100%" stopColor="#1B1612" />
          </linearGradient>
        </defs>

        <g transform="rotate(20 120 120)">
          {/* Twisted Root Handle */}
          <path
            d="M116 32 C110 85, 126 145, 114 214 L126 214 C136 145, 122 85, 126 32 Z"
            fill="url(#handleWood)"
            stroke="#00A86B"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          {/* Hammer Back-Head */}
          <polygon
            points="126,52 162,56 168,78 162,98 126,96"
            fill="url(#axeMetal)"
            stroke="#B9C5C0"
            strokeWidth="1.4"
          />

          {/* Curved Axe Blade */}
          <path
            d="M114 48 C82 34, 52 44, 42 75 C52 106, 82 116, 114 100 Z"
            fill="url(#axeMetal)"
            stroke="#B9C5C0"
            strokeWidth="1.5"
          />

          {/* Glowing Emerald Blade Edge */}
          <path
            d="M48 58 C38 72, 38 78, 48 92"
            fill="none"
            stroke="#39FF88"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 8px #39FF88)' }}
          />

          {/* Center Binding Collar */}
          <rect
            x="108"
            y="46"
            width="24"
            height="56"
            rx="4"
            fill="#18221E"
            stroke="#00A86B"
            strokeWidth="1.5"
          />
          <circle
            cx="120"
            cy="74"
            r="6"
            fill="#39FF88"
            style={{ filter: 'drop-shadow(0 0 8px #39FF88)' }}
          />
        </g>
      </svg>
    </motion.div>
  );
}
