import { useCallback, useEffect, useRef, useState } from 'react';
import { Pencil, Volume2, VolumeX } from 'lucide-react';
import { PastelBowBackground, type ConfettiPiece } from './components/PastelBowBackground';
import { PasscodeLock } from './components/PasscodeLock';
import { CustomizeModal } from './components/CustomizeModal';
import { PhotoBubbles } from './components/PhotoBubbles';
import {
  MascotBathtub,
  MascotBlush,
  MascotKiss,
  MascotPeeking,
  MascotPhoneHearts,
  MascotQuestion,
} from './components/YellowMascots';
import { loadConfig, saveConfig, type GreetingConfig, type StepId } from './types/greeting';
import { musicBox } from './utils/musicBox';

const THINKING_TEASES = [
  'LAHHH kok mikir-mikir 🥺 ayoo dong sayang, masa nggak excited sama aku?!',
  'ihhh jangan dipencet terus yang itu dong 😭 aku udah siapin kejutan lucu nih!',
  'plisss pencet "OF COURSEEEE!!" aja yaa sayanggg 🥺🤍',
  'oke aku makin cemberut nih kalo masih mikir-mikir 😩✨',
];

const BG_MUSIC_SRC = '/assets/aistudio/Olivia_Rodrigo___the_cure__Lyrics__a902b2bf.mp3';

const PRIMARY_BTN =
  'inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-full bg-gradient-to-b from-[#FCE58F] to-[#F6D365] border border-[#E6BF4D] text-[15px] font-bold text-[#61490F] shadow-[0_6px_16px_-6px_rgba(204,158,34,0.55),0_2px_0_rgba(220,178,58,0.55)] hover:from-[#FDE99D] hover:to-[#F9D972] active:translate-y-[1px] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99616]';

const SECONDARY_BTN =
  'inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-full bg-[#FFFDF6] border border-[#EBD595] text-[14.5px] font-bold text-[#7A652E] shadow-[0_4px_12px_-6px_rgba(176,138,38,0.3)] hover:bg-[#FFF5D2] active:translate-y-[1px] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99616]';

export default function App() {
  const [config, setConfig] = useState<GreetingConfig>(() => loadConfig());
  const [step, setStep] = useState<StepId>('lock');
  const [thinkCount, setThinkCount] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const pieceIdRef = useRef(0);
  const letterRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const userMutedRef = useRef(false);

  const spawnBurst = useCallback(
    (originX: number, originY: number, count = 18, includePink = false) => {
      const kinds: ConfettiPiece['kind'][] = includePink
        ? ['heart-gold', 'heart-pink', 'heart-outline', 'sparkle', 'heart-white']
        : ['heart-gold', 'heart-outline', 'sparkle', 'heart-white'];

      const next: ConfettiPiece[] = Array.from({ length: count }).map((_, i) => {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 75 + Math.random() * 140;
        pieceIdRef.current += 1;
        return {
          id: pieceIdRef.current,
          x: originX,
          y: originY,
          tx: Math.cos(angle) * speed,
          ty: Math.sin(angle) * speed - 45,
          rot: (Math.random() - 0.5) * 90,
          dur: 1.15 + Math.random() * 0.55,
          kind: kinds[Math.floor(Math.random() * kinds.length)],
          size: 13 + Math.floor(Math.random() * 11),
        };
      });

      setConfetti((prev) => [...prev.slice(-48), ...next]);
      const ids = new Set(next.map((p) => p.id));
      window.setTimeout(() => {
        setConfetti((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 1900);
    },
    []
  );

  const celebrateCenter = useCallback(
    (count = 24, includePink = false) => {
      spawnBurst(window.innerWidth / 2, window.innerHeight * 0.44, count, includePink);
    },
    [spawnBurst]
  );

  const goTo = useCallback(
    (next: StepId, celebrate = false, includePink = false) => {
      setStep(next);
      if (next !== 'question') {
        setThinkCount(0);
      }
      if (next === 'letter' && letterRef.current) {
        letterRef.current.scrollTop = 0;
      }
      if (celebrate) {
        musicBox.playChime();
        celebrateCenter(26, includePink);
      } else {
        musicBox.playKeyTap();
      }
    },
    [celebrateCenter]
  );

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userMutedRef.current = false;
      audio
        .play()
        .then(() => setMusicOn(true))
        .catch(() => setMusicOn(false));
    } else {
      userMutedRef.current = true;
      audio.pause();
      setMusicOn(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.6;
    let disposed = false;

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    const tryStartAudio = () => {
      if (disposed || userMutedRef.current || !audio.paused) return;
      audio
        .play()
        .then(() => {
          if (!disposed) {
            setMusicOn(true);
            removeUnlockListeners();
          }
        })
        .catch(() => {
          // Browser blocked autoplay until a user gesture occurs
        });
    };

    const handleFirstInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-music-toggle="true"]')) return;
      tryStartAudio();
    };

    tryStartAudio();
    window.addEventListener('pointerdown', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);

    return () => {
      disposed = true;
      removeUnlockListeners();
      audio.pause();
      musicBox.stop();
    };
  }, []);

  const handleCanvasTap = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, input, textarea, [role="dialog"]')) return;
    spawnBurst(e.clientX, e.clientY, 5, step === 'cheers' || step === 'finale');
  };

  const handleSaveConfig = (next: GreetingConfig) => {
    setConfig(next);
    saveConfig(next);
  };

  const ofCourseScale = Math.min(1 + thinkCount * 0.08, 1.32);

  return (
    <main
      onClick={handleCanvasTap}
      className="relative min-h-[100dvh] w-full butter-canvas flex flex-col items-center justify-center px-4 py-14 sm:py-16 select-none overflow-hidden"
    >
      <audio
        ref={audioRef}
        src={BG_MUSIC_SRC}
        loop
        preload="auto"
        onPlay={() => setMusicOn(true)}
        onPause={() => setMusicOn(false)}
        className="hidden"
      />

      <PastelBowBackground confetti={confetti} />

      {/* Minimal top-right controls (Music toggle + Edit) */}
      <div className="fixed top-4 right-4 z-30 flex items-center gap-2">
        <button
          type="button"
          data-music-toggle="true"
          onClick={toggleMusic}
          aria-label={musicOn ? 'Matikan musik' : 'Nyalakan musik'}
          title={musicOn ? 'Matikan musik' : 'Nyalakan musik'}
          className="min-w-[44px] min-h-[44px] rounded-full bg-[#FFFDF2]/85 border border-[#EED996] text-[#7D631E] flex items-center justify-center shadow-[0_6px_16px_-8px_rgba(168,128,28,0.45)] backdrop-blur-sm hover:bg-[#FFF4CC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99616]"
        >
          {musicOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>

        <button
          type="button"
          onClick={() => setEditorOpen(true)}
          aria-label="Sesuaikan isi kartu"
          title="Sesuaikan password & surat"
          className="min-w-[44px] min-h-[44px] rounded-full bg-[#FFFDF2]/85 border border-[#EED996] text-[#7D631E] flex items-center justify-center shadow-[0_6px_16px_-8px_rgba(168,128,28,0.45)] backdrop-blur-sm hover:bg-[#FFF4CC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99616]"
        >
          <Pencil className="w-[18px] h-[18px]" />
        </button>
      </div>

      {/* Main interactive stage */}
      <div className="relative z-20 w-full flex flex-col items-center justify-center pointer-events-none">
        {step === 'lock' && (
          <div className="w-full pointer-events-auto">
            <PasscodeLock
              config={config}
              onUnlock={() => {
                goTo('unlocked', true);
              }}
            />
          </div>
        )}

        {step === 'unlocked' && (
          <section
            key="unlocked"
            className="pointer-events-auto w-full max-w-md mx-auto text-center animate-stage-in px-2"
          >
            <MascotPeeking />
            <h1 className="mt-2 font-display text-[32px] sm:text-[36px] leading-[1.14] font-bold text-[#6C5212] text-balance">
              {config.unlockedTitle}
              <span className="block">{config.unlockedSubtitle}</span>
            </h1>
            <p className="mt-3 text-[15.5px] font-semibold text-[#6D5B2B] max-w-xs mx-auto leading-relaxed">
              {config.unlockedSubtext}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => goTo('question')}
                className={PRIMARY_BTN}
              >
                tap disinii sayang 🤍
              </button>
            </div>
          </section>
        )}

        {step === 'question' && (
          <section
            key="question"
            className="pointer-events-auto w-full max-w-lg mx-auto text-center animate-stage-in px-2"
          >
            <MascotQuestion sad={thinkCount > 0} />
            <h1 className="mt-3 font-display text-[25px] sm:text-[30px] leading-[1.24] font-bold text-[#6C5212] text-balance">
              {config.questionLine1}
              <span className="block">{config.questionLine2}</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                style={{ transform: `scale(${ofCourseScale})` }}
                onClick={() => goTo('yeay', true)}
                className={PRIMARY_BTN}
              >
                OF COURSEEEE!!
              </button>
              <button
                type="button"
                onClick={() => {
                  musicBox.playKeyTap();
                  setThinkCount((c) => c + 1);
                }}
                className={SECONDARY_BTN}
              >
                hmm pikir-pikir dulu
              </button>
            </div>

            <div className="min-h-[48px] mt-5 flex items-start justify-center">
              {thinkCount > 0 && (
                <p
                  key={thinkCount}
                  className="text-[14.5px] font-bold text-[#8A6D22] max-w-sm leading-snug animate-stage-in"
                >
                  {THINKING_TEASES[(thinkCount - 1) % THINKING_TEASES.length]}
                </p>
              )}
            </div>
          </section>
        )}

        {step === 'yeay' && (
          <section
            key="yeay"
            className="pointer-events-auto w-full max-w-md mx-auto text-center animate-stage-in px-2"
          >
            <MascotBathtub />
            <h1 className="mt-2 font-display text-[34px] sm:text-[38px] leading-[1.12] font-bold text-[#6C5212]">
              YEAYYYY!!
            </h1>
            <p className="mt-3.5 text-[15.5px] font-semibold text-[#665424] leading-relaxed max-w-[340px] mx-auto">
              {config.yeaySubtitle}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => goTo('newyear', true)}
                className={PRIMARY_BTN}
              >
                GASSS BUKA!! 🤍
              </button>
            </div>
          </section>
        )}

        {step === 'newyear' && (
          <section
            key="newyear"
            className="pointer-events-auto w-full max-w-md mx-auto text-center animate-stage-in px-2"
          >
            <MascotKiss />
            <h1 className="mt-2 font-display text-[30px] sm:text-[35px] leading-[1.15] font-bold text-[#7A5E14] text-balance">
              HAPPY NEW YEAR {config.year}!!
            </h1>
            <p className="mt-3 text-[15.5px] font-semibold text-[#665424] leading-relaxed max-w-[340px] mx-auto">
              {config.newYearSubtitle}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => goTo('letter')}
                className={PRIMARY_BTN}
              >
                next surprise 🤍
              </button>
            </div>
          </section>
        )}

        {step === 'letter' && (
          <section
            key="letter"
            className="pointer-events-auto w-full max-w-[440px] sm:max-w-[500px] mx-auto text-center animate-stage-in px-1"
          >
            <h1 className="font-display text-[28px] sm:text-[34px] leading-[1.12] font-bold text-[#8B6D1B] text-balance">
              HAPPY NEW YEAR
              <span className="block">SAYANGGG!!!</span>
            </h1>

            <div
              ref={letterRef}
              className="mt-5 rounded-[26px] bg-[#FFFDF5]/95 border border-[#F2DC96] shadow-[0_18px_44px_-18px_rgba(168,128,28,0.28)] px-5 sm:px-7 py-5 sm:py-6 text-left max-h-[54dvh] sm:max-h-[56vh] overflow-y-auto letter-scroll select-text"
            >
              <p className="font-display text-[17px] font-bold text-[#7A5E14] mb-3.5">
                {config.letterCardTitle}
              </p>

              <div className="space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.72] font-semibold text-[#5C491A]">
                {config.letterParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 pt-3 text-center text-[14.5px] font-bold text-[#7A5E14]">
                <p>{config.letterSignOff}</p>
                {config.senderName && (
                  <p className="mt-1 font-display text-[18px] text-[#6A4F0F]">
                    {config.senderName}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => goTo('cheers', true, true)}
                className={PRIMARY_BTN}
              >
                next surprise 🤍
              </button>
            </div>
          </section>
        )}

        {step === 'cheers' && (
          <section
            key="cheers"
            className="pointer-events-auto w-full max-w-md mx-auto text-center animate-stage-in px-2"
          >
            <MascotPhoneHearts />
            <h1 className="mt-2 font-display text-[32px] sm:text-[36px] leading-[1.12] font-bold text-[#7A5E14]">
              CHEERS TO
              <span className="block">{config.year}!!</span>
            </h1>
            <p className="mt-3.5 text-[15.5px] font-semibold text-[#665424] leading-relaxed max-w-[340px] mx-auto">
              {config.cheersSubtitle}
            </p>
            <p className="mt-3 text-[15px] font-semibold text-[#6E5A28] max-w-[320px] mx-auto">
              {config.cheersLine2}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => goTo('finale', true, true)}
                className={PRIMARY_BTN}
              >
                last one 🤍
              </button>
            </div>
          </section>
        )}

        {step === 'finale' && (
          <section
            key="finale"
            className="pointer-events-auto relative w-full max-w-md mx-auto text-center animate-stage-in px-2"
          >
            <MascotBlush />
            <h1 className="mt-2 font-display text-[29px] sm:text-[34px] leading-[1.15] font-bold text-[#7A5E14] text-balance">
              LET&apos;S MAKE
              <span className="block">{config.year} UNFORGETTABLE!!</span>
            </h1>
            <p className="mt-3.5 text-[15.5px] font-semibold text-[#665424] leading-relaxed max-w-[340px] mx-auto">
              {config.finaleSubtitle}
            </p>
            <p className="mt-3 text-[15.5px] font-bold text-[#785E18]">
              {config.finaleLine2}
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => goTo('lock')}
                className={PRIMARY_BTN}
              >
                replay 🤍
              </button>
            </div>
          </section>
        )}
      </div>

      {/* Floating photo soap bubbles on finale page */}
      {step === 'finale' && <PhotoBubbles />}

      {/* Customize editor modal */}
      <CustomizeModal
        open={editorOpen}
        config={config}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveConfig}
      />
    </main>
  );
}
