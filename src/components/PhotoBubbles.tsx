import { useState, type CSSProperties } from 'react';
import { X } from 'lucide-react';

interface BubblePhotoItem {
  id: string;
  src: string;
  alt: string;
  positionClass: string;
  sizeClass: string;
  imgClass?: string;
  dur: string;
  delay: string;
}

const BUBBLE_PHOTOS: BubblePhotoItem[] = [
  {
    id: 'p1',
    src: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_08.45.59__1__1bce84e9.jpeg',
    alt: 'Foto kenangan 1',
    positionClass: 'top-[7%] left-[4%] sm:top-[10%] sm:left-[7%]',
    sizeClass: 'w-[72px] h-[72px] sm:w-[110px] sm:h-[110px]',
    imgClass: 'object-cover object-center',
    dur: '5.6s',
    delay: '0s',
  },
  {
    id: 'p2',
    src: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_08.45.59_64dc593a.jpeg',
    alt: 'Foto kenangan 2',
    positionClass: 'top-[13%] right-[4%] sm:top-[12%] sm:right-[8%]',
    sizeClass: 'w-[68px] h-[68px] sm:w-[104px] sm:h-[104px]',
    imgClass: 'object-cover object-center',
    dur: '6.2s',
    delay: '0.8s',
  },
  {
    id: 'p3',
    src: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_08.45.59__2__191be43e.jpeg',
    alt: 'Foto kenangan 3',
    positionClass: 'bottom-[13%] left-[5%] sm:bottom-[14%] sm:left-[9%]',
    sizeClass: 'w-[74px] h-[74px] sm:w-[114px] sm:h-[114px]',
    // Zoom in slightly to crop out phone status bar and gallery strip
    imgClass: 'object-cover object-[50%_40%] scale-[1.48]',
    dur: '5.9s',
    delay: '1.4s',
  },
  {
    id: 'p4',
    src: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_08.46.00__1__67eddcca.jpeg',
    alt: 'Foto kenangan 4',
    positionClass: 'bottom-[10%] right-[5%] sm:bottom-[13%] sm:right-[9%]',
    sizeClass: 'w-[72px] h-[72px] sm:w-[116px] sm:h-[116px]',
    imgClass: 'object-cover object-[50%_35%]',
    dur: '6.5s',
    delay: '0.4s',
  },
  {
    id: 'p5',
    src: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_08.46.00_7e86e5e4.jpeg',
    alt: 'Foto kenangan 5',
    positionClass: 'top-[46%] left-[2%] sm:top-[44%] sm:left-[4%]',
    sizeClass: 'w-[60px] h-[60px] sm:w-[94px] sm:h-[94px]',
    imgClass: 'object-cover object-[50%_35%]',
    dur: '5.4s',
    delay: '1.9s',
  },
  {
    id: 'p1-extra',
    src: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_08.46.00__1__67eddcca.jpeg',
    alt: 'Foto kenangan spesial',
    positionClass: 'hidden md:block top-[46%] right-[4%]',
    sizeClass: 'w-[96px] h-[96px]',
    imgClass: 'object-cover object-[50%_35%]',
    dur: '6.1s',
    delay: '1.1s',
  },
  {
    id: 'p5-extra',
    src: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_08.45.59__1__1bce84e9.jpeg',
    alt: 'Foto kenangan manis',
    positionClass: 'hidden lg:block bottom-[8%] left-[27%]',
    sizeClass: 'w-[84px] h-[84px]',
    imgClass: 'object-cover object-center',
    dur: '5.8s',
    delay: '2.2s',
  },
  {
    id: 'p2-extra',
    src: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_08.46.00_7e86e5e4.jpeg',
    alt: 'Foto kenangan lucu',
    positionClass: 'hidden lg:block top-[8%] right-[26%]',
    sizeClass: 'w-[80px] h-[80px]',
    imgClass: 'object-cover object-[50%_35%]',
    dur: '6.4s',
    delay: '0.6s',
  },
];

const MINI_SOAP_BUBBLES = [
  { pos: 'top-[27%] left-[18%]', size: 'w-4 h-4 sm:w-5 sm:h-5', dur: '4.6s', delay: '0.2s' },
  { pos: 'top-[28%] right-[16%]', size: 'w-3.5 h-3.5 sm:w-5 sm:h-5', dur: '5.1s', delay: '1.1s' },
  { pos: 'bottom-[28%] left-[17%]', size: 'w-3.5 h-3.5 sm:w-4 sm:h-4', dur: '4.8s', delay: '0.7s' },
  { pos: 'bottom-[27%] right-[17%]', size: 'w-4 h-4 sm:w-6 sm:h-6', dur: '5.4s', delay: '1.6s' },
  { pos: 'top-[10%] left-[38%]', size: 'w-3 h-3 sm:w-4 sm:h-4', dur: '4.9s', delay: '2.0s' },
  { pos: 'bottom-[8%] right-[35%]', size: 'w-3.5 h-3.5 sm:w-5 sm:h-5', dur: '5.2s', delay: '0.4s' },
];

export function PhotoBubbles() {
  const [selected, setSelected] = useState<BubblePhotoItem | null>(null);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-label="Gelembung foto kenangan">
        {/* Decorative tiny translucent soap bubbles */}
        {MINI_SOAP_BUBBLES.map((b, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${b.pos} ${b.size} animate-bubble-float`}
            style={
              {
                background:
                  'radial-gradient(circle at 32% 30%, rgba(255,255,255,0.92) 0%, rgba(196,232,255,0.42) 55%, rgba(162,210,250,0.22) 100%)',
                border: '1px solid rgba(255,255,255,0.85)',
                boxShadow: 'inset 0 -3px 6px rgba(255,182,212,0.28), 0 4px 12px rgba(92,162,218,0.2)',
                '--bdur': b.dur,
                '--bdelay': b.delay,
              } as CSSProperties
            }
            aria-hidden="true"
          />
        ))}

        {/* Interactive photo soap bubbles */}
        {BUBBLE_PHOTOS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(item);
            }}
            aria-label={`Lihat ${item.alt}`}
            className={`pointer-events-auto group absolute rounded-full ${item.positionClass} ${item.sizeClass} animate-bubble-float transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58A3DC]`}
            style={
              {
                '--bdur': item.dur,
                '--bdelay': item.delay,
                padding: '4px',
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(182,226,255,0.75) 50%, rgba(255,204,224,0.8) 100%)',
                boxShadow:
                  '0 12px 28px -10px rgba(58, 126, 184, 0.36), inset 0 2px 6px rgba(255,255,255,0.95), inset 0 -4px 10px rgba(132,196,245,0.35)',
              } as CSSProperties
            }
          >
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#E5F3FF]">
              <img
                src={item.src}
                alt={item.alt}
                referrerPolicy="no-referrer"
                className={`w-full h-full ${item.imgClass ?? 'object-cover object-center'}`}
              />
              {/* Glossy soap bubble inner rim & specular shine */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  boxShadow:
                    'inset 0 6px 14px rgba(255,255,255,0.45), inset 0 -8px 14px rgba(114,185,240,0.28)',
                }}
              />
              <div
                className="pointer-events-none absolute top-[10%] left-[16%] w-[34%] h-[18%] rounded-full -rotate-30"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.05) 100%)',
                }}
              />
              <div
                className="pointer-events-none absolute top-[26%] left-[14%] w-[9%] h-[9%] rounded-full bg-white/75"
              />
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox preview when tapping any photo bubble */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto"
          onClick={(e) => {
            e.stopPropagation();
            setSelected(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#1B3A57]/45 backdrop-blur-sm animate-stage-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-sm w-full rounded-[28px] bg-white p-3 border border-[#CBE5FA] shadow-[0_24px_60px_-18px_rgba(27,58,87,0.45)]"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Tutup foto"
              className="absolute -top-3 -right-3 z-10 min-w-[40px] min-h-[40px] rounded-full bg-white border border-[#CBE5FA] text-[#285C87] flex items-center justify-center shadow-md hover:bg-[#EDF6FF] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-full aspect-[3/4] rounded-[20px] overflow-hidden bg-[#EAF5FF]">
              <img
                src={selected.src}
                alt={selected.alt}
                referrerPolicy="no-referrer"
                className={`w-full h-full ${
                  selected.id === 'p3'
                    ? 'object-cover object-[50%_40%] scale-[1.42]'
                    : 'object-cover object-center'
                }`}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
