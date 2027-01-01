import type { CSSProperties } from 'react';

function ElephantDefs() {
  return (
    <defs>
      <radialGradient id="eleSkinGrad" cx="42%" cy="32%" r="70%">
        <stop offset="0%" stopColor="#DCEFFF" />
        <stop offset="58%" stopColor="#A8D4F5" />
        <stop offset="100%" stopColor="#7CB3DE" />
      </radialGradient>
      <radialGradient id="eleBellyGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#F2F9FF" />
        <stop offset="100%" stopColor="#CFE8FC" />
      </radialGradient>
      <radialGradient id="eleEarGrad" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stopColor="#C3E3FC" />
        <stop offset="100%" stopColor="#8CC0E8" />
      </radialGradient>
      <radialGradient id="eleCheekGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FF9FB8" stopOpacity="0.85" />
        <stop offset="100%" stopColor="#FF9FB8" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="boxFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#E5BA88" />
        <stop offset="100%" stopColor="#C99660" />
      </linearGradient>
      <linearGradient id="boxFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F0CA9C" />
        <stop offset="100%" stopColor="#D7A773" />
      </linearGradient>
      <linearGradient id="tubGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFDF5" />
        <stop offset="100%" stopColor="#D5EBF9" />
      </linearGradient>
      <linearGradient id="phoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7A8CA3" />
        <stop offset="100%" stopColor="#4F6075" />
      </linearGradient>
    </defs>
  );
}

/** Screen 1: Cute squad of 5 baby blue elephants bouncing happily together */
export function MascotSquad() {
  const miniCoords = [
    { x: 26, y: 58, s: 0.62, delay: '0.2s', rot: -8 },
    { x: 134, y: 58, s: 0.62, delay: '0.45s', rot: 8 },
    { x: 50, y: 38, s: 0.68, delay: '0.1s', rot: -4 },
    { x: 110, y: 38, s: 0.68, delay: '0.35s', rot: 4 },
    { x: 80, y: 55, s: 0.8, delay: '0s', rot: 0 },
  ];

  return (
    <svg
      viewBox="0 0 160 96"
      className="w-40 h-24 mx-auto overflow-visible"
      aria-label="Kelompok gajah biru lucu"
    >
      <ElephantDefs />
      <ellipse cx="80" cy="88" rx="58" ry="6" fill="rgba(54, 108, 156, 0.14)" />
      {miniCoords.map((m, i) => (
        <g
          key={i}
          transform={`translate(${m.x}, ${m.y}) scale(${m.s}) rotate(${m.rot})`}
          className="animate-mascot-bounce"
          style={{ animationDelay: m.delay } as CSSProperties}
        >
          {/* Floppy ears */}
          <g transform="translate(-25, -10) rotate(-14)">
            <ellipse cx="0" cy="0" rx="13" ry="15" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
            <ellipse cx="1.5" cy="1" rx="7.5" ry="9" fill="#FFD9E5" opacity="0.86" />
          </g>
          <g transform="translate(25, -10) rotate(14)">
            <ellipse cx="0" cy="0" rx="13" ry="15" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
            <ellipse cx="-1.5" cy="1" rx="7.5" ry="9" fill="#FFD9E5" opacity="0.86" />
          </g>
          {/* Body */}
          <ellipse cx="0" cy="15" rx="22" ry="18" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          {/* Little arms */}
          <ellipse cx="-20" cy="6" rx="7" ry="10" transform="rotate(-32 -20 6)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
          <ellipse cx="20" cy="6" rx="7" ry="10" transform="rotate(32 20 6)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
          {/* Belly oval (omitted on frontmost mascot per previous selection) */}
          {i !== 4 && <ellipse cx="0" cy="17" rx="12" ry="10" fill="url(#eleBellyGrad)" />}
          {/* Round head */}
          <ellipse cx="0" cy="-12" rx="22" ry="19" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          {/* Cheeks */}
          <ellipse cx="-12" cy="-7" rx="5.5" ry="3.6" fill="url(#eleCheekGrad)" />
          <ellipse cx="12" cy="-7" rx="5.5" ry="3.6" fill="url(#eleCheekGrad)" />
          {/* Happy eyes */}
          <ellipse cx="-8.5" cy="-14" rx="3.2" ry="3.8" fill="#2A435C" />
          <circle cx="-9.5" cy="-15.4" r="1.2" fill="#FFFFFF" />
          <ellipse cx="8.5" cy="-14" rx="3.2" ry="3.8" fill="#2A435C" />
          <circle cx="7.5" cy="-15.4" r="1.2" fill="#FFFFFF" />
          {/* Little curled trunk */}
          <path
            d="M0 -10 C0 -1 8 2 10 -4"
            fill="none"
            stroke="#6FA6D1"
            strokeWidth="7.8"
            strokeLinecap="round"
          />
          <path
            d="M0 -10 C0 -1 8 2 10 -4"
            fill="none"
            stroke="#BCE0FB"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

/** Screen 2: Cute baby blue elephant popping playfully in and out of a cardboard box */
export function MascotPeeking() {
  return (
    <svg
      viewBox="0 0 200 176"
      className="w-48 h-44 mx-auto overflow-visible"
      aria-label="Animasi gajah lucu keluar masuk kardus"
    >
      <ElephantDefs />
      <defs>
        <clipPath id="elephantBoxClip">
          <rect x="6" y="-30" width="188" height="131" />
        </clipPath>
      </defs>

      {/* Ground soft shadow */}
      <ellipse cx="100" cy="162" rx="60" ry="8" fill="rgba(54, 108, 156, 0.16)" />

      {/* Back open cardboard flaps */}
      <polygon
        points="46,98 30,74 100,74 100,98"
        fill="#C99661"
        stroke="#A87847"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <polygon
        points="154,98 170,74 100,74 100,98"
        fill="#C99661"
        stroke="#A87847"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Dark inside back of box */}
      <rect x="46" y="84" width="108" height="22" rx="2" fill="#8C6238" />

      {/* Clipped elephant that pops up out of the box and ducks back down */}
      <g clipPath="url(#elephantBoxClip)">
        <g className="animate-elephant-pop">
          {/* Tiny floating hearts when popping up */}
          <g className="animate-box-heart" transform="translate(132, 34)">
            <path
              d="M0 7 C0 7 -8 1.5 -8 -3.5 C-8 -6.3 -5.7 -8.5 -3.3 -8.5 C-1.7 -8.5 -0.5 -7.5 0 -6.3 C0.5 -7.5 1.7 -8.5 3.3 -8.5 C5.7 -8.5 8 -6.3 8 -3.5 C8 1.5 0 7 0 7 Z"
              fill="#7FC4F7"
              stroke="#559ED6"
              strokeWidth="1"
            />
          </g>
          <g
            className="animate-box-heart"
            transform="translate(64, 40) scale(0.75)"
            style={{ animationDelay: '0.18s' } as CSSProperties}
          >
            <path
              d="M0 7 C0 7 -8 1.5 -8 -3.5 C-8 -6.3 -5.7 -8.5 -3.3 -8.5 C-1.7 -8.5 -0.5 -7.5 0 -6.3 C0.5 -7.5 1.7 -8.5 3.3 -8.5 C5.7 -8.5 8 -6.3 8 -3.5 C8 1.5 0 7 0 7 Z"
              fill="#FF9FC2"
              stroke="#E56E9B"
              strokeWidth="1"
            />
          </g>

          {/* Left floppy ear */}
          <g transform="translate(62, 62) rotate(-14)">
            <ellipse cx="0" cy="0" rx="22" ry="26" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
            <ellipse cx="2" cy="1" rx="13" ry="16" fill="#FFD9E5" opacity="0.88" />
          </g>

          {/* Right floppy ear */}
          <g transform="translate(138, 62) rotate(14)">
            <ellipse cx="0" cy="0" rx="22" ry="26" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
            <ellipse cx="-2" cy="1" rx="13" ry="16" fill="#FFD9E5" opacity="0.88" />
          </g>

          {/* Shoulders / torso */}
          <ellipse cx="100" cy="100" rx="33" ry="24" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />

          {/* Round cute head */}
          <ellipse cx="100" cy="58" rx="32" ry="29" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="89" cy="40" rx="11" ry="5" transform="rotate(-14 89 40)" fill="rgba(255,255,255,0.65)" />
          <path d="M98 29 Q94 22 100 20 Q105 22 102 29" fill="#90C3EB" stroke="#6FA6D1" strokeWidth="1.4" strokeLinecap="round" />

          {/* Rosy cheeks */}
          <ellipse cx="78" cy="66" rx="8" ry="4.8" fill="url(#eleCheekGrad)" />
          <ellipse cx="122" cy="66" rx="8" ry="4.8" fill="url(#eleCheekGrad)" />

          {/* Happy sparkling eyes */}
          <ellipse cx="85" cy="56" rx="4.4" ry="5.1" fill="#2A435C" />
          <circle cx="83.6" cy="54.2" r="1.6" fill="#FFFFFF" />
          <ellipse cx="115" cy="56" rx="4.4" ry="5.1" fill="#2A435C" />
          <circle cx="113.6" cy="54.2" r="1.6" fill="#FFFFFF" />

          {/* Waving cute curled trunk */}
          <g className="animate-elephant-trunk">
            <path
              d="M100 62 C100 76 112 80 116 70 C118 65 113 61 109 64"
              fill="none"
              stroke="#6FA6D1"
              strokeWidth="12.5"
              strokeLinecap="round"
            />
            <path
              d="M100 62 C100 76 112 80 116 70 C118 65 113 61 109 64"
              fill="none"
              stroke="#BCE0FB"
              strokeWidth="8.8"
              strokeLinecap="round"
            />
            <path d="M96 67 Q100 69 104 67" fill="none" stroke="#7CB3DE" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M98 72 Q102 74 105 71" fill="none" stroke="#7CB3DE" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Little front paws gripping box edge */}
          <ellipse cx="77" cy="96" rx="10" ry="7.5" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
          <ellipse cx="123" cy="96" rx="10" ry="7.5" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
          <path d="M74 98 V94 M80 98 V94" stroke="#6FA6D1" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M120 98 V94 M126 98 V94" stroke="#6FA6D1" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Cardboard box front body */}
      <rect
        x="46"
        y="98"
        width="108"
        height="62"
        rx="4"
        fill="url(#boxFrontGrad)"
        stroke="#A87847"
        strokeWidth="1.8"
      />
      <rect x="91" y="98" width="18" height="24" fill="#F5DFBA" opacity="0.72" />
      <line x1="91" y1="98" x2="91" y2="122" stroke="#D1B07C" strokeWidth="1" opacity="0.6" />
      <line x1="109" y1="98" x2="109" y2="122" stroke="#D1B07C" strokeWidth="1" opacity="0.6" />

      {/* Folded front left & right flaps */}
      <polygon
        points="46,98 30,115 84,115 100,98"
        fill="url(#boxFlapGrad)"
        stroke="#A87847"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="154,98 170,115 116,115 100,98"
        fill="url(#boxFlapGrad)"
        stroke="#A87847"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Tiny cute blue heart sticker on box front */}
      <path
        d="M100 146 C100 146 89 138 89 131.5 C89 128 91.8 125.5 95 125.5 C97.2 125.5 99 126.8 100 128.4 C101 126.8 102.8 125.5 105 125.5 C108.2 125.5 111 128 111 131.5 C111 138 100 146 100 146 Z"
        fill="#A8D4F5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Screen 3: Curious swaying elephant (droops ears & pouts cutely if partner hesitates!) */
export function MascotQuestion({ sad }: { sad: boolean }) {
  return (
    <svg
      viewBox="0 0 190 164"
      className="w-48 h-40 mx-auto overflow-visible"
      aria-label={sad ? 'Gajah cemberut lucu' : 'Gajah penasaran lucu'}
    >
      <ElephantDefs />
      <ellipse cx="95" cy="150" rx="50" ry="7" fill="rgba(54, 108, 156, 0.15)" />

      <g className={sad ? 'animate-shake' : 'animate-mascot-sway'} style={{ transformOrigin: '95px 140px' }}>
        {/* Little wagging tail */}
        <path d="M126 124 Q146 126 144 108" fill="none" stroke="#6FA6D1" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="144" cy="107" r="3.4" fill="#9BCBF2" />

        {/* Cute round feet */}
        <ellipse cx="76" cy="142" rx="13" ry="8" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
        <ellipse cx="114" cy="142" rx="13" ry="8" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />

        {/* Floppy ears (droop lower when sad) */}
        <g transform={sad ? 'translate(54, 80) rotate(-32)' : 'translate(54, 66) rotate(-14)'}>
          <ellipse cx="0" cy="0" rx="22" ry="26" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="2" cy="1" rx="13" ry="16" fill="#FFD9E5" opacity="0.86" />
        </g>
        <g transform={sad ? 'translate(136, 80) rotate(32)' : 'translate(136, 66) rotate(14)'}>
          <ellipse cx="0" cy="0" rx="22" ry="26" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="-2" cy="1" rx="13" ry="16" fill="#FFD9E5" opacity="0.86" />
        </g>

        {/* Body */}
        <ellipse cx="95" cy="112" rx="35" ry="30" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
        <ellipse cx="95" cy="116" rx="21" ry="18" fill="url(#eleBellyGrad)" />

        {/* Little arms */}
        {sad ? (
          <>
            <ellipse cx="62" cy="108" rx="9" ry="15" transform="rotate(18 62 108)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
            <ellipse cx="128" cy="108" rx="9" ry="15" transform="rotate(-18 128 108)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
          </>
        ) : (
          <>
            <ellipse cx="60" cy="103" rx="9" ry="15" transform="rotate(34 60 103)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
            <ellipse cx="130" cy="103" rx="9" ry="15" transform="rotate(-34 130 103)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
          </>
        )}

        {/* Head */}
        <ellipse cx="95" cy="64" rx="34" ry="30" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
        <ellipse cx="83" cy="45" rx="12" ry="5.5" transform="rotate(-15 83 45)" fill="rgba(255,255,255,0.62)" />
        <path d="M93 34 Q89 27 95 25 Q100 27 97 34" fill="#90C3EB" stroke="#6FA6D1" strokeWidth="1.4" strokeLinecap="round" />

        {/* Cheeks */}
        <ellipse cx="73" cy="73" rx="8.5" ry="5.2" fill="url(#eleCheekGrad)" />
        <ellipse cx="117" cy="73" rx="8.5" ry="5.2" fill="url(#eleCheekGrad)" />

        {sad ? (
          <>
            {/* Sad eyebrows & teary puppy eyes */}
            <path d="M72 52 L84 56" stroke="#355878" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M118 52 L106 56" stroke="#355878" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="80" cy="64" rx="5.2" ry="6" fill="#2A435C" />
            <circle cx="78.2" cy="62" r="2.1" fill="#FFFFFF" />
            <circle cx="82.2" cy="66.5" r="1.4" fill="#C7EDFF" />
            <ellipse cx="110" cy="64" rx="5.2" ry="6" fill="#2A435C" />
            <circle cx="108.2" cy="62" r="2.1" fill="#FFFFFF" />
            <circle cx="112.2" cy="66.5" r="1.4" fill="#C7EDFF" />
            {/* Droopy sad trunk */}
            <path
              d="M95 69 C95 84 85 90 82 95"
              fill="none"
              stroke="#6FA6D1"
              strokeWidth="12.5"
              strokeLinecap="round"
            />
            <path
              d="M95 69 C95 84 85 90 82 95"
              fill="none"
              stroke="#BCE0FB"
              strokeWidth="8.6"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* Sweet curious eyes */}
            <ellipse cx="80" cy="62" rx="5" ry="5.8" fill="#2A435C" />
            <circle cx="78.2" cy="60" r="1.9" fill="#FFFFFF" />
            <ellipse cx="110" cy="62" rx="5" ry="5.8" fill="#2A435C" />
            <circle cx="108.2" cy="60" r="1.9" fill="#FFFFFF" />
            {/* Cute question mark beside head */}
            <text
              x="146"
              y="40"
              fill="#5A9DD1"
              fontSize="24"
              fontWeight="700"
              className="font-display"
            >
              ?
            </text>
            {/* Swaying curled trunk */}
            <g className="animate-elephant-trunk" style={{ transformOrigin: '95px 69px' }}>
              <path
                d="M95 69 C95 83 107 86 111 76 C113 71 108 68 104 71"
                fill="none"
                stroke="#6FA6D1"
                strokeWidth="12.5"
                strokeLinecap="round"
              />
              <path
                d="M95 69 C95 83 107 86 111 76 C113 71 108 68 104 71"
                fill="none"
                stroke="#BCE0FB"
                strokeWidth="8.6"
                strokeLinecap="round"
              />
            </g>
          </>
        )}
      </g>
    </svg>
  );
}

/** Screen 4: Excited baby elephant splashing in a bubble bath & spraying sparkles/bubbles */
export function MascotBathtub() {
  return (
    <svg
      viewBox="0 0 200 166"
      className="w-52 h-44 mx-auto overflow-visible"
      aria-label="Gajah lucu mandi busa gembira"
    >
      <ElephantDefs />
      <ellipse cx="100" cy="152" rx="66" ry="7" fill="rgba(54, 108, 156, 0.15)" />

      {/* Sparkling water spray bubbles popping from trunk */}
      <g className="animate-box-heart" transform="translate(120, 26)">
        <circle cx="0" cy="0" r="5" fill="#C9ECFF" stroke="#7CC0ED" strokeWidth="1.2" />
        <circle cx="11" cy="-8" r="3.6" fill="#FFFFFF" stroke="#85C7F2" strokeWidth="1.1" />
        <circle cx="-10" cy="-6" r="3.2" fill="#E3F5FF" stroke="#85C7F2" strokeWidth="1.1" />
      </g>

      <g className="animate-mascot-bounce">
        {/* Waving left arm */}
        <g className="animate-wave-arm" style={{ transformOrigin: '60px 92px' }}>
          <ellipse cx="46" cy="74" rx="9" ry="18" transform="rotate(-28 46 74)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />
        </g>

        {/* Big happy ears */}
        <g transform="translate(56, 62) rotate(-18)">
          <ellipse cx="0" cy="0" rx="20" ry="24" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.7" />
          <ellipse cx="2" cy="1" rx="11.5" ry="14" fill="#FFD9E5" opacity="0.88" />
        </g>
        <g transform="translate(124, 62) rotate(18)">
          <ellipse cx="0" cy="0" rx="20" ry="24" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.7" />
          <ellipse cx="-2" cy="1" rx="11.5" ry="14" fill="#FFD9E5" opacity="0.88" />
        </g>

        {/* Torso */}
        <ellipse cx="90" cy="100" rx="31" ry="22" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.7" />
        {/* Head */}
        <ellipse cx="90" cy="60" rx="30" ry="27" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.7" />
        <ellipse cx="79" cy="43" rx="10" ry="4.5" transform="rotate(-14 79 43)" fill="rgba(255,255,255,0.62)" />

        {/* Rosy cheeks */}
        <ellipse cx="70" cy="67" rx="7.5" ry="4.5" fill="url(#eleCheekGrad)" />
        <ellipse cx="110" cy="67" rx="7.5" ry="4.5" fill="url(#eleCheekGrad)" />

        {/* Joyful crescent eyes */}
        <path d="M72 58 Q78 51 84 58" fill="none" stroke="#2A435C" strokeWidth="3" strokeLinecap="round" />
        <path d="M96 58 Q102 51 108 58" fill="none" stroke="#2A435C" strokeWidth="3" strokeLinecap="round" />

        {/* Trunk raised joyfully upward */}
        <path
          d="M92 66 C106 66 118 56 120 40"
          fill="none"
          stroke="#6FA6D1"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M92 66 C106 66 118 56 120 40"
          fill="none"
          stroke="#BCE0FB"
          strokeWidth="8.2"
          strokeLinecap="round"
        />
      </g>

      {/* Cute little rubber ducky on tub rim */}
      <g transform="translate(148 84)">
        <ellipse cx="0" cy="7" rx="11" ry="8" fill="#FFE15C" stroke="#D9A520" strokeWidth="1.2" />
        <circle cx="-4" cy="-3" r="6.5" fill="#FFE15C" stroke="#D9A520" strokeWidth="1.2" />
        <path d="M-11 -2 L-16 -0.5 L-11 2 Z" fill="#FF9234" />
        <circle cx="-6" cy="-4.5" r="1.3" fill="#3B2C16" />
      </g>

      {/* Fluffy bubbles */}
      <circle cx="52" cy="96" r="9" fill="#FFFFFF" opacity="0.95" />
      <circle cx="64" cy="94" r="7" fill="#FFFFFF" opacity="0.9" />
      <circle cx="118" cy="95" r="8" fill="#FFFFFF" opacity="0.95" />
      <circle cx="132" cy="98" r="6" fill="#FFFFFF" opacity="0.88" />
      <circle cx="42" cy="84" r="4.5" fill="#FFFFFF" stroke="#B7DCF7" strokeWidth="1" opacity="0.85" />

      {/* Cream & baby-blue ceramic bathtub */}
      <path
        d="M34 101 C34 140 54 149 100 149 C146 149 166 140 166 101 Z"
        fill="url(#tubGrad)"
        stroke="#7BAFD6"
        strokeWidth="2"
      />
      <rect x="28" y="96" width="144" height="11" rx="5.5" fill="#FFFFFF" stroke="#7BAFD6" strokeWidth="1.7" />
    </svg>
  );
}

/** Screen 5: Sweet winking baby elephant blowing a flying pink heart kiss from its trunk */
export function MascotKiss() {
  return (
    <svg
      viewBox="0 0 190 164"
      className="w-48 h-40 mx-auto overflow-visible"
      aria-label="Gajah lucu mengirim ciuman hati"
    >
      <ElephantDefs />
      <ellipse cx="90" cy="150" rx="50" ry="7" fill="rgba(54, 108, 156, 0.15)" />

      <g className="animate-mascot-sway" style={{ transformOrigin: '90px 140px' }}>
        {/* Floppy ears */}
        <g transform="translate(48, 66) rotate(-16)">
          <ellipse cx="0" cy="0" rx="22" ry="26" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="2" cy="1" rx="13" ry="16" fill="#FFD9E5" opacity="0.88" />
        </g>
        <g transform="translate(130, 66) rotate(16)">
          <ellipse cx="0" cy="0" rx="22" ry="26" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="-2" cy="1" rx="13" ry="16" fill="#FFD9E5" opacity="0.88" />
        </g>

        {/* Body */}
        <ellipse cx="88" cy="116" rx="35" ry="29" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
        <ellipse cx="88" cy="120" rx="20" ry="17" fill="url(#eleBellyGrad)" />
        {/* Little paw */}
        <ellipse cx="56" cy="108" rx="9" ry="14" transform="rotate(24 56 108)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.6" />

        {/* Head */}
        <ellipse cx="88" cy="64" rx="34" ry="30" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
        <ellipse cx="76" cy="45" rx="12" ry="5.5" transform="rotate(-15 76 45)" fill="rgba(255,255,255,0.62)" />
        <path d="M86 34 Q82 27 88 25 Q93 27 90 34" fill="#90C3EB" stroke="#6FA6D1" strokeWidth="1.4" strokeLinecap="round" />

        {/* Cheeks */}
        <ellipse cx="66" cy="74" rx="8.5" ry="5.2" fill="url(#eleCheekGrad)" />
        <ellipse cx="111" cy="74" rx="8.5" ry="5.2" fill="url(#eleCheekGrad)" />

        {/* Open happy eye + cute wink */}
        <ellipse cx="73" cy="62" rx="5" ry="5.8" fill="#2A435C" />
        <circle cx="71.2" cy="60" r="1.9" fill="#FFFFFF" />
        <path d="M97 62 Q104 55 111 62" fill="none" stroke="#2A435C" strokeWidth="3" strokeLinecap="round" />

        {/* Trunk curled sideways blowing a kiss */}
        <g className="animate-elephant-trunk" style={{ transformOrigin: '88px 72px' }}>
          <path
            d="M88 71 C100 79 114 78 122 68"
            fill="none"
            stroke="#6FA6D1"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M88 71 C100 79 114 78 122 68"
            fill="none"
            stroke="#BCE0FB"
            strokeWidth="8.2"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Flying pink kiss heart */}
      <g className="animate-kiss-heart" transform="translate(124, 66)">
        <path
          d="M0 10 C0 10 -12 2 -12 -5 C-12 -9 -8.6 -12 -5 -12 C-2.6 -12 -0.8 -10.5 0 -8.8 C0.8 -10.5 2.6 -12 5 -12 C8.6 -12 12 -9 12 -5 C12 2 0 10 0 10 Z"
          fill="#FF82A9"
          stroke="#E55C88"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}

/** Screen 7: Happy baby elephant holding a phone with bursting pink & blue hearts */
export function MascotPhoneHearts() {
  const hearts = [
    { hx: '-44px', hy: '-32px', delay: '0s', s: 0.9, cx: 90, cy: 62, fill: '#FF9FC2', stroke: '#E56E9B' },
    { hx: '48px', hy: '-28px', delay: '0.45s', s: 1.0, cx: 106, cy: 56, fill: '#8CCDFC', stroke: '#559ED6' },
    { hx: '-26px', hy: '-52px', delay: '0.85s', s: 0.78, cx: 92, cy: 48, fill: '#FF9FC2', stroke: '#E56E9B' },
    { hx: '26px', hy: '-54px', delay: '1.15s', s: 0.85, cx: 100, cy: 46, fill: '#FF9FC2', stroke: '#E56E9B' },
    { hx: '-56px', hy: '-6px', delay: '1.4s', s: 0.75, cx: 74, cy: 68, fill: '#8CCDFC', stroke: '#559ED6' },
    { hx: '58px', hy: '-2px', delay: '0.65s', s: 0.8, cx: 118, cy: 70, fill: '#FF9FC2', stroke: '#E56E9B' },
  ];

  return (
    <svg
      viewBox="0 0 200 166"
      className="w-52 h-44 mx-auto overflow-visible"
      aria-label="Gajah lucu memegang ponsel penuh hati"
    >
      <ElephantDefs />
      <ellipse cx="96" cy="152" rx="54" ry="7" fill="rgba(54, 108, 156, 0.15)" />

      <g className="animate-mascot-bounce">
        {/* Floppy ears */}
        <g transform="translate(50, 64) rotate(-14)">
          <ellipse cx="0" cy="0" rx="21" ry="25" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="2" cy="1" rx="12" ry="15" fill="#FFD9E5" opacity="0.88" />
        </g>
        <g transform="translate(128, 64) rotate(14)">
          <ellipse cx="0" cy="0" rx="21" ry="25" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="-2" cy="1" rx="12" ry="15" fill="#FFD9E5" opacity="0.88" />
        </g>

        {/* Body */}
        <ellipse cx="89" cy="114" rx="35" ry="30" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
        <ellipse cx="89" cy="118" rx="20" ry="17" fill="url(#eleBellyGrad)" />
        {/* Head */}
        <ellipse cx="89" cy="62" rx="33" ry="29" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
        <ellipse cx="77" cy="44" rx="11" ry="5" transform="rotate(-14 77 44)" fill="rgba(255,255,255,0.62)" />

        {/* Cheeks */}
        <ellipse cx="67" cy="70" rx="8" ry="4.8" fill="url(#eleCheekGrad)" />
        <ellipse cx="111" cy="70" rx="8" ry="4.8" fill="url(#eleCheekGrad)" />

        {/* Sparkling eyes */}
        <ellipse cx="76" cy="60" rx="5" ry="5.8" fill="#2A435C" />
        <circle cx="74.2" cy="58" r="1.9" fill="#FFFFFF" />
        <ellipse cx="102" cy="60" rx="5" ry="5.8" fill="#2A435C" />
        <circle cx="100.2" cy="58" r="1.9" fill="#FFFFFF" />

        {/* Curled happy trunk reaching toward phone */}
        <path
          d="M89 67 C90 82 104 88 112 78"
          fill="none"
          stroke="#6FA6D1"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M89 67 C90 82 104 88 112 78"
          fill="none"
          stroke="#BCE0FB"
          strokeWidth="8.2"
          strokeLinecap="round"
        />

        {/* Paws holding phone */}
        <ellipse cx="114" cy="100" rx="11" ry="8" transform="rotate(-12 114 100)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.5" />
        <ellipse cx="96" cy="104" rx="10" ry="7.5" transform="rotate(14 96 104)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.5" />

        {/* Cute phone */}
        <g transform="translate(120 76) rotate(14)">
          <rect x="0" y="0" width="28" height="46" rx="6" fill="url(#phoneGrad)" stroke="#3D4B5C" strokeWidth="1.5" />
          <rect x="3.5" y="5" width="21" height="33" rx="3" fill="#DFF2FF" />
          <path
            d="M14 26 C14 26 8 21.5 8 18 C8 16 9.6 14.6 11.3 14.6 C12.5 14.6 13.4 15.3 14 16.2 C14.6 15.3 15.5 14.6 16.7 14.6 C18.4 14.6 20 16 20 18 C20 21.5 14 26 14 26 Z"
            fill="#FF79A8"
          />
        </g>
      </g>

      {/* Popping hearts bursting out */}
      {hearts.map((h, idx) => (
        <g
          key={idx}
          transform={`translate(${h.cx}, ${h.cy}) scale(${h.s})`}
          className="animate-phone-heart"
          style={
            {
              '--hx': h.hx,
              '--hy': h.hy,
              '--hdelay': h.delay,
            } as CSSProperties
          }
        >
          <path
            d="M0 10 C0 10 -12 2 -12 -5 C-12 -9 -8.6 -12 -5 -12 C-2.6 -12 -0.8 -10.5 0 -8.8 C0.8 -10.5 2.6 -12 5 -12 C8.6 -12 12 -9 12 -5 C12 2 0 10 0 10 Z"
            fill={h.fill}
            stroke={h.stroke}
            strokeWidth="1.3"
          />
        </g>
      ))}
    </svg>
  );
}

/** Screen 8: Shy blushing baby elephant covering its rosy cheeks happily */
export function MascotBlush() {
  return (
    <svg
      viewBox="0 0 190 164"
      className="w-48 h-40 mx-auto overflow-visible"
      aria-label="Gajah lucu malu-malu"
    >
      <ElephantDefs />
      <ellipse cx="95" cy="150" rx="50" ry="7" fill="rgba(54, 108, 156, 0.15)" />

      <g className="animate-blush-wiggle" style={{ transformOrigin: '95px 140px' }}>
        {/* Floppy ears tucked slightly forward shyly */}
        <g transform="translate(50, 68) rotate(-10)">
          <ellipse cx="0" cy="0" rx="23" ry="27" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="2" cy="1" rx="13.5" ry="16.5" fill="#FFD9E5" opacity="0.9" />
        </g>
        <g transform="translate(140, 68) rotate(10)">
          <ellipse cx="0" cy="0" rx="23" ry="27" fill="url(#eleEarGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
          <ellipse cx="-2" cy="1" rx="13.5" ry="16.5" fill="#FFD9E5" opacity="0.9" />
        </g>

        {/* Body */}
        <ellipse cx="95" cy="116" rx="35" ry="29" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
        <ellipse cx="95" cy="120" rx="21" ry="17" fill="url(#eleBellyGrad)" />

        {/* Head */}
        <ellipse cx="95" cy="64" rx="35" ry="31" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.8" />
        <ellipse cx="82" cy="44" rx="12" ry="5.5" transform="rotate(-14 82 44)" fill="rgba(255,255,255,0.65)" />
        <path d="M93 33 Q89 26 95 24 Q100 26 97 33" fill="#90C3EB" stroke="#6FA6D1" strokeWidth="1.4" strokeLinecap="round" />

        {/* Extra rosy blush */}
        <ellipse cx="69" cy="74" rx="10.5" ry="6.4" fill="url(#eleCheekGrad)" />
        <ellipse cx="121" cy="74" rx="10.5" ry="6.4" fill="url(#eleCheekGrad)" />

        {/* Happy shy eyes */}
        <ellipse cx="79" cy="62" rx="4.9" ry="5.7" fill="#2A435C" />
        <circle cx="77.4" cy="60" r="1.9" fill="#FFFFFF" />
        <ellipse cx="111" cy="62" rx="4.9" ry="5.7" fill="#2A435C" />
        <circle cx="109.4" cy="60" r="1.9" fill="#FFFFFF" />

        {/* Cute curled shy trunk */}
        <path
          d="M95 69 C95 82 106 84 108 75 C110 70 104 68 101 72"
          fill="none"
          stroke="#6FA6D1"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M95 69 C95 82 106 84 108 75 C110 70 104 68 101 72"
          fill="none"
          stroke="#BCE0FB"
          strokeWidth="8.2"
          strokeLinecap="round"
        />

        {/* Cute paws covering rosy cheeks shyly */}
        <ellipse cx="59" cy="78" rx="10.5" ry="13.5" transform="rotate(-16 59 78)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.7" />
        <ellipse cx="131" cy="78" rx="10.5" ry="13.5" transform="rotate(16 131 78)" fill="url(#eleSkinGrad)" stroke="#6FA6D1" strokeWidth="1.7" />
      </g>

      {/* Little floating shy hearts */}
      <g className="animate-box-heart" transform="translate(148, 30) scale(0.85)">
        <path
          d="M0 7 C0 7 -8 1.5 -8 -3.5 C-8 -6.3 -5.7 -8.5 -3.3 -8.5 C-1.7 -8.5 -0.5 -7.5 0 -6.3 C0.5 -7.5 1.7 -8.5 3.3 -8.5 C5.7 -8.5 8 -6.3 8 -3.5 C8 1.5 0 7 0 7 Z"
          fill="#FF9FC2"
          stroke="#E56E9B"
          strokeWidth="1"
        />
      </g>
      <g
        className="animate-box-heart"
        transform="translate(42, 34) scale(0.75)"
        style={{ animationDelay: '0.6s' } as CSSProperties}
      >
        <path
          d="M0 7 C0 7 -8 1.5 -8 -3.5 C-8 -6.3 -5.7 -8.5 -3.3 -8.5 C-1.7 -8.5 -0.5 -7.5 0 -6.3 C0.5 -7.5 1.7 -8.5 3.3 -8.5 C5.7 -8.5 8 -6.3 8 -3.5 C8 1.5 0 7 0 7 Z"
          fill="#8CCDFC"
          stroke="#559ED6"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
