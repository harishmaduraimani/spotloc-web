import { useMemo } from 'react';
import { motion } from 'framer-motion';

const IG_COLORS = [
  '#833AB4', // Purple
  '#C13584', // Magenta
  '#E1306C', // Pink
  '#ff1678', // SpotLoc Pink
  '#F77737', // Orange
  '#FCAF45', // Yellow
];

/** Deterministic pseudo-random generator for clean, consistent SSR/client particles */
function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Antigravity-inspired radial particle field in Instagram spectrum colours.
 * Supports:
 * - variant="hero": sweeping orbital dashes, tiny location markers, and coordinate ticks around a clean readable center.
 * - variant="subtle": sparse ambient micro-dots for light editorial sections (e.g. Two-Column Discovery).
 * - variant="dark": glowing Instagram-hued radial dashes for dark cinematic panels & Final CTA.
 */
export default function ParticleField({ variant = 'hero', className = '' }) {
  const particles = useMemo(() => {
    const rand = seeded(variant === 'hero' ? 4219 : variant === 'dark' ? 8813 : 2041);

    if (variant === 'subtle') {
      return Array.from({ length: 72 }, (_, i) => ({
        id: `sub-${i}`,
        type: 'dot',
        x: rand() * 1200,
        y: rand() * 420,
        r: 1.1 + rand() * 1.4,
        color: i % 5 === 0 ? IG_COLORS[i % IG_COLORS.length] : '#a1a1aa',
        opacity: i % 5 === 0 ? 0.35 : 0.28,
        dx: (rand() - 0.5) * 8,
        dy: (rand() - 0.5) * 8,
        duration: 6 + rand() * 5,
      }));
    }

    const items = [];
    const cx = 720;
    const cy = 360;

    // Concentric radial arcs of angled dashes — iconic Antigravity visual motif in Instagram colours
    const rings = variant === 'dark' ? [180, 250, 325, 405, 490, 580] : [265, 330, 400, 475, 555, 640];
    rings.forEach((radius, rIdx) => {
      const count = variant === 'dark' ? 22 + rIdx * 5 : 26 + rIdx * 6;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const rx = radius * 1.18;
        const ry = radius * 0.78;
        const x = cx + Math.cos(angle) * rx;
        const y = cy + Math.sin(angle) * ry;

        // Keep the center text zone completely airy & unobstructed on hero
        if (variant === 'hero' && x > 420 && x < 1020 && y > 165 && y < 555) {
          continue;
        }
        if (x < -20 || x > 1460 || y < -20 || y > 740) continue;

        const deg = (angle * 180) / Math.PI + 90;
        const colorIndex = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * IG_COLORS.length) % IG_COLORS.length;
        const isPin = variant === 'hero' && i % 13 === 0 && rIdx >= 1 && rIdx <= 4;
        const isCoord = variant === 'hero' && !isPin && i % 17 === 0 && rIdx >= 2;

        items.push({
          id: `${variant}-${rIdx}-${i}`,
          type: isPin ? 'pin' : isCoord ? 'coord' : 'dash',
          x,
          y,
          deg,
          length: 5 + rand() * 7,
          stroke: 1.8 + rand() * 1.4,
          color: IG_COLORS[Math.abs(colorIndex)],
          opacity: variant === 'dark' ? 0.45 + rand() * 0.45 : 0.42 + rand() * 0.48,
          dx: (rand() - 0.5) * 14,
          dy: (rand() - 0.5) * 14,
          duration: 5 + rand() * 6,
          coordText: `${(12 + rand() * 16).toFixed(1)}°N`,
        });
      }
    });

    return items;
  }, [variant]);

  const viewBox = variant === 'subtle' ? '0 0 1200 420' : '0 0 1440 720';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        {particles.map((p) => {
          if (p.type === 'dot') {
            return (
              <circle
                key={p.id}
                cx={p.x}
                cy={p.y}
                r={p.r}
                fill={p.color}
                opacity={p.opacity}
              />
            );
          }

          if (p.type === 'pin') {
            return (
              <motion.g
                key={p.id}
                initial={{ x: p.x, y: p.y }}
                animate={{ x: [p.x, p.x + p.dx, p.x], y: [p.y, p.y + p.dy, p.y] }}
                transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut' }}
                opacity={p.opacity}
              >
                <path
                  d="M0 -7 C-3.3 -7 -6 -4.3 -6 -1 C-6 3.2 0 8.5 0 8.5 C0 8.5 6 3.2 6 -1 C6 -4.3 3.3 -7 0 -7 Z"
                  fill="none"
                  stroke={p.color}
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="-1.2" r="1.7" fill={p.color} />
              </motion.g>
            );
          }

          if (p.type === 'coord') {
            return (
              <motion.text
                key={p.id}
                x={p.x}
                y={p.y}
                fill={p.color}
                opacity={p.opacity * 0.65}
                fontSize="9"
                fontFamily="DM Sans, monospace"
                fontWeight="600"
                animate={{ opacity: [p.opacity * 0.45, p.opacity * 0.85, p.opacity * 0.45] }}
                transition={{ duration: p.duration, repeat: Infinity, ease: 'easeInOut' }}
              >
                {p.coordText}
              </motion.text>
            );
          }

          return (
            <motion.line
              key={p.id}
              x1={p.x - p.length / 2}
              y1={p.y}
              x2={p.x + p.length / 2}
              y2={p.y}
              stroke={p.color}
              strokeWidth={p.stroke}
              strokeLinecap="round"
              opacity={p.opacity}
              transform={`rotate(${p.deg} ${p.x} ${p.y})`}
              animate={{
                opacity: [p.opacity * 0.6, p.opacity, p.opacity * 0.6],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
