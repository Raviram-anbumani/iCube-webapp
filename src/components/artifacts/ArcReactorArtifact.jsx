import { motion } from 'framer-motion';
import arcReactorImg from '../../assets/images/artifacts/arc-reactor-3d.png';

export default function ArcReactorArtifact({
  className = 'w-40 h-40',
  emeraldAura = true,
  pulse = true,
}) {
  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Pulsating Emerald External Energy Aura */}
      <div
        aria-hidden="true"
        className={`absolute inset-1 rounded-full blur-2xl pointer-events-none ${
          emeraldAura ? 'bg-[#00A86B]/40' : 'bg-cyan-400/30'
        } ${pulse ? 'animate-pulse' : ''}`}
      />

      {/* Periodic Emerald Energy Expansion Ring */}
      {pulse && (
        <motion.div
          animate={{ scale: [0.85, 1.28], opacity: [0.65, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-1 rounded-full border border-[#39FF88]/75 pointer-events-none"
        />
      )}

      {/* Rotating Outer Mechanical Energy Ring */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-dashed border-[#39FF88]/45 animate-spin-slow pointer-events-none"
      />

      {/* Photorealistic 3D Arc Reactor Render */}
      <img
        src={arcReactorImg}
        alt="Arc Reactor Core Artifact"
        className="relative z-10 w-full h-full object-contain animate-[spin_40s_linear_infinite] drop-shadow-[0_0_28px_rgba(56,189,248,0.5)]"
        draggable={false}
      />
    </div>
  );
}
