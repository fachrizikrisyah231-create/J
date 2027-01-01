import type { CSSProperties } from 'react';

export interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  rot: number;
  dur: number;
  kind: 'heart-gold' | 'heart-white' | 'heart-outline' | 'sparkle' | 'heart-pink';
  size: number;
}

const AMBIENT_ITEMS = [
  { left: '8%', dur: '9.5s', delay: '0s', drift: '18px', size: 16, kind: 'heart-outline' },
  { left: '19%', dur: '11.2s', delay: '2.1s', drift: '-20px', size: 14, kind: 'sparkle' },
  { left: '34%', dur: '10.4s', delay: '4.5s', drift: '14px', size: 18, kind: 'heart-gold' },
  { left: '52%', dur: '12.0s', delay: '1.2s', drift: '-16px', size: 15, kind: 'heart-outline' },
  { left: '68%', dur: '9.8s', delay: '3.6s', drift: '22px', size: 14, kind: 'sparkle' },
  { left: '81%', dur: '11.6s', delay: '0.8s', drift: '-18px', size: 17, kind: 'heart-gold' },
  { left: '92%', dur: '10.2s', delay: '5.2s', drift: '-14px', size: 15, kind: 'heart-outline' },
  { left: '44%', dur: '13.1s', delay: '6.0s', drift: '24px', size: 13, kind: 'sparkle' },
] as const;

function FloatingGlyph({
  kind,
  size,
}: {
  kind: 'heart-gold' | 'heart-white' | 'heart-outline' | 'sparkle' | 'heart-pink';
  size: number;
}) {
  if (kind === 'sparkle') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 1.5C12.8 7.5 16.5 11.2 22.5 12C16.5 12.8 12.8 16.5 12 22.5C11.2 16.5 7.5 12.8 1.5 12C7.5 11.2 11.2 7.5 12 1.5Z"
          fill="#F5C542"
        />
      </svg>
    );
  }

  if (kind === 'heart-outline') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20.5C12 20.5 3.5 14.8 3.5 8.8C3.5 5.9 5.8 3.8 8.4 3.8C10.1 3.8 11.4 4.7 12 5.9C12.6 4.7 13.9 3.8 15.6 3.8C18.2 3.8 20.5 5.9 20.5 8.8C20.5 14.8 12 20.5 12 20.5Z"
          stroke="#E5B94E"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="rgba(255,252,235,0.45)"
        />
      </svg>
    );
  }

  const fill =
    kind === 'heart-pink'
      ? '#F792B6'
      : kind === 'heart-white'
        ? '#FFFDF5'
        : '#F4C542';

  const stroke =
    kind === 'heart-pink'
      ? '#E56C97'
      : kind === 'heart-white'
        ? '#E6CA7A'
        : '#D99E1E';

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.5C12 20.5 3.5 14.8 3.5 8.8C3.5 5.9 5.8 3.8 8.4 3.8C10.1 3.8 11.4 4.7 12 5.9C12.6 4.7 13.9 3.8 15.6 3.8C18.2 3.8 20.5 5.9 20.5 8.8C20.5 14.8 12 20.5 12 20.5Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Seamless pastel cute elephant, daisy, heart, and sparkle background pattern
const ELEPHANT_PATTERN_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
  <!-- Cute Elephant 1 (facing right) -->
  <g transform="translate(58 60) rotate(-6)" opacity="0.62">
    <!-- Little tail -->
    <path d="M-24 4 C-32 4 -34 12 -31 18" fill="none" stroke="#85B9E0" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="-30" cy="19" r="2.2" fill="#A9D3F2"/>
    <!-- Body -->
    <ellipse cx="-6" cy="8" rx="20" ry="15" fill="#BFE0FA" stroke="#8ABEE4" stroke-width="1.3"/>
    <!-- Legs -->
    <rect x="-20" y="16" width="8.5" height="12" rx="4" fill="#BFE0FA" stroke="#8ABEE4" stroke-width="1.2"/>
    <rect x="-4" y="16" width="8.5" height="12" rx="4" fill="#BFE0FA" stroke="#8ABEE4" stroke-width="1.2"/>
    <!-- Head -->
    <circle cx="13" cy="-2" r="14.5" fill="#C8E6FD" stroke="#8ABEE4" stroke-width="1.3"/>
    <!-- Big floppy ear -->
    <ellipse cx="4" cy="-2" rx="9" ry="11.5" transform="rotate(-12 4 -2)" fill="#A8D3F5" stroke="#8ABEE4" stroke-width="1.2"/>
    <ellipse cx="4" cy="-1" rx="5" ry="7" transform="rotate(-12 4 -1)" fill="#E3F2FD"/>
    <!-- Curled happy trunk -->
    <path d="M24 -1 C33 -1 37 6 33 13 C30 17 24 15 24 11" fill="none" stroke="#8ABEE4" stroke-width="6.8" stroke-linecap="round"/>
    <path d="M24 -1 C33 -1 37 6 33 13 C30 17 24 15 24 11" fill="none" stroke="#C8E6FD" stroke-width="4.4" stroke-linecap="round"/>
    <!-- Eye & blush -->
    <circle cx="18" cy="-4.5" r="2" fill="#466885"/>
    <circle cx="17.3" cy="-5.2" r="0.7" fill="#FFFFFF"/>
    <ellipse cx="18" cy="1" rx="3.2" ry="1.8" fill="#F8B4C8" opacity="0.65"/>
  </g>
  <!-- Cute Elephant 2 (facing left) -->
  <g transform="translate(180 174) scale(-0.92, 0.92) rotate(-5)" opacity="0.58">
    <!-- Little tail -->
    <path d="M-24 4 C-32 4 -34 12 -31 18" fill="none" stroke="#85B9E0" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="-30" cy="19" r="2.2" fill="#A9D3F2"/>
    <!-- Body -->
    <ellipse cx="-6" cy="8" rx="20" ry="15" fill="#C4E3FC" stroke="#8ABEE4" stroke-width="1.3"/>
    <!-- Legs -->
    <rect x="-20" y="16" width="8.5" height="12" rx="4" fill="#C4E3FC" stroke="#8ABEE4" stroke-width="1.2"/>
    <rect x="-4" y="16" width="8.5" height="12" rx="4" fill="#C4E3FC" stroke="#8ABEE4" stroke-width="1.2"/>
    <!-- Head -->
    <circle cx="13" cy="-2" r="14.5" fill="#CDE9FE" stroke="#8ABEE4" stroke-width="1.3"/>
    <!-- Big floppy ear -->
    <ellipse cx="4" cy="-2" rx="9" ry="11.5" transform="rotate(-12 4 -2)" fill="#ACD6F6" stroke="#8ABEE4" stroke-width="1.2"/>
    <ellipse cx="4" cy="-1" rx="5" ry="7" transform="rotate(-12 4 -1)" fill="#E6F4FE"/>
    <!-- Curled happy trunk -->
    <path d="M24 -1 C33 -1 37 6 33 13 C30 17 24 15 24 11" fill="none" stroke="#8ABEE4" stroke-width="6.8" stroke-linecap="round"/>
    <path d="M24 -1 C33 -1 37 6 33 13 C30 17 24 15 24 11" fill="none" stroke="#CDE9FE" stroke-width="4.4" stroke-linecap="round"/>
    <!-- Eye & blush -->
    <circle cx="18" cy="-4.5" r="2" fill="#466885"/>
    <circle cx="17.3" cy="-5.2" r="0.7" fill="#FFFFFF"/>
    <ellipse cx="18" cy="1" rx="3.2" ry="1.8" fill="#F8B4C8" opacity="0.65"/>
  </g>
  <!-- Tiny Daisy 1 -->
  <g transform="translate(178 48)" opacity="0.72">
    <circle cx="0" cy="-7" r="4.5" fill="#FFFFFF"/>
    <circle cx="6.5" cy="-2" r="4.5" fill="#FFFFFF"/>
    <circle cx="4" cy="5.5" r="4.5" fill="#FFFFFF"/>
    <circle cx="-4" cy="5.5" r="4.5" fill="#FFFFFF"/>
    <circle cx="-6.5" cy="-2" r="4.5" fill="#FFFFFF"/>
    <circle cx="0" cy="0" r="3.8" fill="#9ED0F8"/>
  </g>
  <!-- Tiny Daisy 2 -->
  <g transform="translate(52 184)" opacity="0.66">
    <circle cx="0" cy="-6" r="4" fill="#FFFFFF"/>
    <circle cx="5.7" cy="-1.8" r="4" fill="#FFFFFF"/>
    <circle cx="3.5" cy="4.8" r="4" fill="#FFFFFF"/>
    <circle cx="-3.5" cy="4.8" r="4" fill="#FFFFFF"/>
    <circle cx="-5.7" cy="-1.8" r="4" fill="#FFFFFF"/>
    <circle cx="0" cy="0" r="3.4" fill="#9ED0F8"/>
  </g>
  <!-- Delicate Hearts -->
  <path d="M124 124 C124 124 115 118 115 112 C115 109 117.4 107 120 107 C121.7 107 123.2 108 124 109.4 C124.8 108 126.3 107 128 107 C130.6 107 133 109 133 112 C133 118 124 124 124 124 Z" fill="none" stroke="#85BFE9" stroke-width="1.5" opacity="0.58"/>
  <path d="M24 120 C24 120 18 116 18 112 C18 110 19.6 108.7 21.3 108.7 C22.5 108.7 23.4 109.3 24 110.2 C24.6 109.3 25.5 108.7 26.7 108.7 C28.4 108.7 30 110 30 112 C30 116 24 120 24 120 Z" fill="#B5DCF9" opacity="0.55"/>
  <!-- Sparkles -->
  <path d="M128 28 L130 34 L136 36 L130 38 L128 44 L126 38 L120 36 L126 34 Z" fill="#FFFFFF" opacity="0.92"/>
  <path d="M214 108 L215.8 113 L221 114.8 L215.8 116.6 L214 121.6 L212.2 116.6 L207 114.8 L212.2 113 Z" fill="#89C2EC" opacity="0.5"/>
  <path d="M116 204 L117.5 208.5 L122 210 L117.5 211.5 L116 216 L114.5 211.5 L110 210 L114.5 208.5 Z" fill="#FFFFFF" opacity="0.88"/>
  <circle cx="96" cy="68" r="2.2" fill="#89C2EC" opacity="0.48"/>
  <circle cx="154" cy="128" r="2" fill="#FFFFFF" opacity="0.92"/>
  <circle cx="68" cy="136" r="1.8" fill="#89C2EC" opacity="0.45"/>
</svg>
`);

export function PastelBowBackground({ confetti }: { confetti: ConfettiPiece[] }) {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {/* Tiled cute elephant & daisy wallpaper */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,${ELEPHANT_PATTERN_SVG}")`,
          backgroundSize: '240px 240px',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Soft radial glow in center so text stays crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(242, 249, 255, 0.56) 0%, rgba(224, 241, 255, 0.14) 60%, rgba(190, 224, 252, 0.28) 100%)',
        }}
      />

      {/* Ambient gently rising hearts & sparkles */}
      {AMBIENT_ITEMS.map((item, idx) => (
        <div
          key={idx}
          className="absolute -bottom-10 animate-float-up opacity-0"
          style={
            {
              left: item.left,
              '--dur': item.dur,
              '--delay': item.delay,
              '--drift': item.drift,
            } as CSSProperties
          }
        >
          <FloatingGlyph kind={item.kind} size={item.size} />
        </div>
      ))}

      {/* Interactive burst confetti */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-confetti-pop"
          style={
            {
              left: `${piece.x}px`,
              top: `${piece.y}px`,
              '--tx': `${piece.tx}px`,
              '--ty': `${piece.ty}px`,
              '--rot': `${piece.rot}deg`,
              '--dur': `${piece.dur}s`,
            } as CSSProperties
          }
        >
          <FloatingGlyph kind={piece.kind} size={piece.size} />
        </div>
      ))}
    </div>
  );
}
