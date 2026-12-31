/**
 * Definisi shared SVG gradients, patterns, dan shadows realistis bertema industri
 * (brushed steel, cast iron, copper, brass, micro-cellular PU foam, PVC belt).
 * Dipakai ulang oleh visual technical cutaway & animasi agar proporsi/material konsisten.
 */
export function IndustrialSvgDefs({ prefix = 'ind' }: { prefix?: string }) {
  return (
    <defs>
      {/* Brushed sheet metal steel */}
      <linearGradient id={`${prefix}-steel`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#e2e8f0" />
        <stop offset="35%" stopColor="#cbd5e1" />
        <stop offset="68%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#64748b" />
      </linearGradient>
      <linearGradient id={`${prefix}-steel-v`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f1f5f9" />
        <stop offset="40%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#64748b" />
      </linearGradient>
      {/* Dark industrial cast iron / machine paint */}
      <linearGradient id={`${prefix}-machine-blue`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3b6e9c" />
        <stop offset="45%" stopColor="#264b6e" />
        <stop offset="100%" stopColor="#18324a" />
      </linearGradient>
      <linearGradient id={`${prefix}-cast-dark`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="50%" stopColor="#334155" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
      {/* Chrome piston rod */}
      <linearGradient id={`${prefix}-chrome`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="28%" stopColor="#cbd5e1" />
        <stop offset="55%" stopColor="#ffffff" />
        <stop offset="82%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      {/* Copper coil / piping */}
      <linearGradient id={`${prefix}-copper`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="45%" stopColor="#c2632b" />
        <stop offset="100%" stopColor="#7c2d12" />
      </linearGradient>
      {/* Brass fittings */}
      <linearGradient id={`${prefix}-brass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fde68a" />
        <stop offset="55%" stopColor="#d97706" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
      {/* Hydraulic amber oil */}
      <linearGradient id={`${prefix}-oil`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#b45309" stopOpacity="0.95" />
      </linearGradient>
      {/* Pneumatic compressed air blue */}
      <linearGradient id={`${prefix}-air`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#0284c7" stopOpacity="0.85" />
      </linearGradient>
      {/* Micro-cellular rigid PU foam pattern */}
      <pattern id={`${prefix}-pu-foam`} width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="#f3e3b3" />
        <circle cx="3" cy="3" r="1.4" fill="#e2ca86" opacity="0.8" />
        <circle cx="10" cy="4" r="1.1" fill="#fbf3d5" opacity="0.85" />
        <circle cx="6" cy="10" r="1.5" fill="#d9be72" opacity="0.7" />
        <circle cx="12" cy="11" r="1" fill="#e6cf8e" opacity="0.75" />
      </pattern>
      {/* Industrial dark green PVC conveyor belt */}
      <pattern id={`${prefix}-belt-tex`} width="16" height="8" patternUnits="userSpaceOnUse">
        <rect width="16" height="8" fill="#1e5645" />
        <line x1="0" y1="0" x2="16" y2="0" stroke="#164234" strokeWidth="1" />
        <line x1="0" y1="4" x2="16" y2="4" stroke="#286e58" strokeWidth="0.6" />
      </pattern>
      {/* Glossy white thermoformed plastic liner */}
      <linearGradient id={`${prefix}-plastic-white`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="60%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </linearGradient>
      {/* Safety hazard yellow/black stripes */}
      <pattern id={`${prefix}-hazard`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="12" fill="#eab308" />
        <rect x="6" width="6" height="12" fill="#1e293b" />
      </pattern>
      {/* Soft contact drop shadow */}
      <filter id={`${prefix}-shadow`} x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.22" />
      </filter>
    </defs>
  );
}
