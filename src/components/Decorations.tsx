import { useMemo } from 'react';

// ============================================================
// Floating petals background — lightweight CSS-animated petals
// that drift upward across the screen. Pure CSS, no JS per-frame.
// ============================================================
export function FloatingPetals({ count = 14, className = 'z-0' }: { count?: number; className?: string }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const left = Math.random() * 100;
      const delay = Math.random() * 15;
      const duration = 14 + Math.random() * 12;
      const size = 8 + Math.random() * 14;
      const opacity = 0.25 + Math.random() * 0.35;
      const hue = Math.random() > 0.5 ? 'blush' : 'gold';
      return { id: i, left, delay, duration, size, opacity, hue };
    });
  }, [count]);

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`}>
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute bottom-0"
          style={{
            left: `${p.left}%`,
            animation: `floatUp ${p.duration}s linear ${p.delay}s infinite`,
          }}
        >
          <svg
            width={p.size}
            height={p.size}
            viewBox="0 0 20 20"
            style={{ opacity: p.opacity }}
          >
            <path
              d="M10 0 C 14 6 14 14 10 20 C 6 14 6 6 10 0 Z"
              fill={p.hue === 'blush' ? '#f3b0c0' : '#f4dd9c'}
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// Sparkle / twinkle stars — small glowing dots that pulse
// ============================================================
export function Sparkles({ count = 8, className = '' }: { count?: number; className?: string }) {
  const sparkles = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 2,
      size: 3 + Math.random() * 5,
    }));
  }, [count]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z"
              fill="#f4dd9c"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// Floral corner ornament — hand-illustrated rose + vine SVG
// Place in corners of cards/sections. Rotates via prop.
// ============================================================
export function FloralCorner({
  className = '',
  size = 120,
  flipX = false,
  flipY = false,
  color = '#931d41',
  accent = '#d18a1e',
}: {
  className?: string;
  size?: number;
  flipX?: boolean;
  flipY?: boolean;
  color?: string;
  accent?: string;
}) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      fill="none"
    >
      {/* Main vine */}
      <path
        d="M5 5 C 30 20 45 40 55 65 C 60 80 65 95 70 115"
        stroke={accent}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Rose — layered petals */}
      <g transform="translate(18,18)">
        <circle cx="0" cy="0" r="14" fill={color} opacity="0.3" />
        <path d="M0 -12 C 8 -10 12 -4 10 4 C 8 10 2 12 -4 10 C -10 8 -12 2 -10 -4 C -8 -10 -4 -12 0 -12 Z" fill={color} opacity="0.85" />
        <path d="M0 -8 C 5 -7 8 -3 7 2 C 6 6 2 8 -2 7 C -6 6 -8 2 -7 -2 C -6 -6 -3 -8 0 -8 Z" fill={color} />
        <circle cx="0" cy="0" r="3" fill={accent} opacity="0.6" />
      </g>
      {/* Leaves */}
      <g transform="translate(40,50) rotate(30)">
        <path d="M0 0 C 8 -4 16 -2 18 4 C 14 6 6 4 0 0 Z" fill={color} opacity="0.6" />
        <path d="M0 0 L 16 2" stroke={accent} strokeWidth="0.8" opacity="0.5" />
      </g>
      <g transform="translate(55,80) rotate(-20)">
        <path d="M0 0 C 10 -3 18 0 20 6 C 14 8 6 6 0 0 Z" fill={color} opacity="0.5" />
        <path d="M0 0 L 18 4" stroke={accent} strokeWidth="0.8" opacity="0.5" />
      </g>
      {/* Small bud */}
      <g transform="translate(65,105)">
        <circle cx="0" cy="0" r="4" fill={color} opacity="0.7" />
        <circle cx="0" cy="0" r="2" fill={accent} opacity="0.5" />
      </g>
      {/* Tiny petals scattered */}
      <circle cx="30" cy="35" r="2" fill={accent} opacity="0.4" />
      <circle cx="50" cy="70" r="1.5" fill={accent} opacity="0.3" />
    </svg>
  );
}

// ============================================================
// Ornamental divider — gold floral line divider with center motif
// ============================================================
export function GoldDivider({ className = '', width = 280 }: { className?: string; width?: number }) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg width={width} height="40" viewBox="0 0 280 40" fill="none">
        {/* Left line */}
        <path d="M10 20 H 110" stroke="#d18a1e" strokeWidth="1" opacity="0.6" />
        <path d="M10 20 H 110" stroke="#f4dd9c" strokeWidth="0.5" />
        {/* Left leaf */}
        <path d="M105 20 C 115 15 120 15 125 20 C 120 25 115 25 105 20 Z" fill="#d18a1e" opacity="0.5" />
        {/* Right line */}
        <path d="M170 20 H 270" stroke="#d18a1e" strokeWidth="1" opacity="0.6" />
        <path d="M170 20 H 270" stroke="#f4dd9c" strokeWidth="0.5" />
        {/* Right leaf */}
        <path d="M175 20 C 165 15 160 15 155 20 C 160 25 165 25 175 20 Z" fill="#d18a1e" opacity="0.5" />
        {/* Center diamond motif */}
        <g transform="translate(140,20)">
          <path d="M0 -10 L 8 0 L 0 10 L -8 0 Z" stroke="#d18a1e" strokeWidth="1" fill="none" />
          <path d="M0 -6 L 5 0 L 0 6 L -5 0 Z" fill="#d18a1e" opacity="0.3" />
          <circle cx="0" cy="0" r="2" fill="#f4dd9c" />
          <circle cx="-14" cy="0" r="1.5" fill="#d18a1e" opacity="0.6" />
          <circle cx="14" cy="0" r="1.5" fill="#d18a1e" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

// ============================================================
// Gold geometric Islamic pattern border — repeating 8-point star
// ============================================================
export function GoldBorderPattern({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="100%" height="20" viewBox="0 0 400 20" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <pattern id="goldStar" x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
          <g transform="translate(20,10)">
            <path
              d="M0 -6 L 3 -3 L 6 0 L 3 3 L 0 6 L -3 3 L -6 0 L -3 -3 Z"
              stroke="#d18a1e"
              strokeWidth="0.6"
              fill="none"
              opacity="0.5"
            />
            <circle cx="0" cy="0" r="1.2" fill="#f4dd9c" opacity="0.5" />
          </g>
        </pattern>
      </defs>
      <rect width="400" height="20" fill="url(#goldStar)" />
    </svg>
  );
}

// ============================================================
// Ornate frame wrapper — wraps content with gold corners + border
// ============================================================
export function OrnateFrame({
  children,
  className = '',
  cornerColor = '#931d41',
  cornerAccent = '#d18a1e',
}: {
  children: React.ReactNode;
  className?: string;
  cornerColor?: string;
  cornerAccent?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <FloralCorner className="absolute top-0 left-0" size={90} color={cornerColor} accent={cornerAccent} />
      <FloralCorner className="absolute top-0 right-0" size={90} flipX color={cornerColor} accent={cornerAccent} />
      <FloralCorner className="absolute bottom-0 left-0" size={90} flipY color={cornerColor} accent={cornerAccent} />
      <FloralCorner className="absolute bottom-0 right-0" size={90} flipX flipY color={cornerColor} accent={cornerAccent} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// ============================================================
// Decorative section heading with gold flourishes
// ============================================================
export function SectionHeading({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <GoldDivider width={200} />
      <h2 className="font-serif text-2xl sm:text-3xl text-gold-gradient tracking-wide mt-2 mb-2 text-center">
        {children}
      </h2>
      <GoldDivider width={200} />
    </div>
  );
}
