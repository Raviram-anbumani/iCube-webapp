export default function ScrollProgress({ progress }) {
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#008F55] via-[#00A86B] to-[#39FF88] transition-[width] duration-75"
        style={{
          width: `${progress}%`,
          boxShadow: '0 0 14px rgba(57, 255, 136, 0.9)',
        }}
      />
    </div>
  );
}
