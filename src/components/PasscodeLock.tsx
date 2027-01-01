import { useEffect, useState } from 'react';
import { Delete, Heart } from 'lucide-react';
import { MascotSquad } from './YellowMascots';
import type { GreetingConfig } from '../types/greeting';
import { musicBox } from '../utils/musicBox';

interface PasscodeLockProps {
  config: GreetingConfig;
  onUnlock: (rect?: DOMRect) => void;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function PasscodeLock({ config, onUnlock }: PasscodeLockProps) {
  const [digits, setDigits] = useState<string>('');
  const [isError, setIsError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const expectedLength = 6;

  const submitDigit = (d: string) => {
    if (isError || digits.length >= expectedLength) return;
    musicBox.playKeyTap();
    const next = digits + d;
    setDigits(next);

    if (next.length === expectedLength) {
      if (next === config.passcode) {
        musicBox.playChime();
        window.setTimeout(() => onUnlock(), 220);
      } else {
        setIsError(true);
        setAttempts((a) => a + 1);
        window.setTimeout(() => {
          setDigits('');
          setIsError(false);
        }, 680);
      }
    }
  };

  const removeDigit = () => {
    if (isError || digits.length === 0) return;
    musicBox.playKeyTap();
    setDigits((prev) => prev.slice(0, -1));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (/^\d$/.test(e.key)) {
        submitDigit(e.key);
      } else if (e.key === 'Backspace') {
        removeDigit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="w-full max-w-[380px] sm:max-w-[404px] mx-auto animate-stage-in px-1">
      <div
        className={`rounded-[30px] bg-white/95 border border-[#CBE5FA] shadow-[0_18px_46px_-18px_rgba(44,116,179,0.22)] px-6 sm:px-7 pt-7 pb-6 text-center transition-transform ${
          isError ? 'animate-shake' : ''
        }`}
      >
        <h1 className="font-display text-[25px] sm:text-[28px] leading-[1.18] font-bold text-[#235784] tracking-[-0.01em] text-balance">
          {config.lockTitle}
          <span className="block mt-0.5">{config.lockSubtitle}</span>
        </h1>

        <p className="mt-2.5 text-[14.5px] font-semibold text-[#4A7599]">
          {config.lockSubHint}
        </p>

        <div className="mt-3 mb-2">
          <MascotSquad />
        </div>

        {/* 6 Heart PIN indicators */}
        <div
          className="flex items-center justify-center gap-2.5 my-4 min-h-[26px]"
          aria-label={`${digits.length} dari 6 digit terisi`}
        >
          {Array.from({ length: expectedLength }).map((_, idx) => {
            const filled = idx < digits.length;
            return filled ? (
              <span
                key={idx}
                className={`inline-block w-3.5 h-3.5 rounded-full transition-transform duration-150 scale-110 ${
                  isError ? 'bg-[#E57373]' : 'bg-[#3B82B6]'
                }`}
              />
            ) : (
              <Heart
                key={idx}
                className={`w-[18px] h-[18px] transition-colors ${
                  isError ? 'text-[#E59A9A]' : 'text-[#9CC8EA]'
                }`}
                strokeWidth={2}
              />
            );
          })}
        </div>

        {/* Error hint line */}
        <div className="min-h-[20px] mb-2">
          {isError ? (
            <p className="text-[12.5px] font-bold text-[#C65353]">
              upss salahh sayang, coba inget lagi yaa 🥺
            </p>
          ) : attempts >= 2 ? (
            <p className="text-[12px] font-semibold text-[#5282AA]">
              masih lupa? ketuk ikon pensil di kanan atas buat liat/ubah kode
            </p>
          ) : null}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          {KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => submitDigit(key)}
              className="min-h-[48px] sm:min-h-[50px] rounded-2xl bg-[#F5FAFF] border border-[#CFE5F7] text-[20px] font-semibold text-[#285C87] tabular-nums shadow-[0_2px_0_rgba(147,197,235,0.45)] hover:bg-[#E6F3FF] active:translate-y-[1px] active:bg-[#D4EBFF] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D9AD6]"
            >
              {key}
            </button>
          ))}

          {/* Bottom row: spacer, 0, backspace */}
          <div aria-hidden="true" />
          <button
            type="button"
            onClick={() => submitDigit('0')}
            className="min-h-[48px] sm:min-h-[50px] rounded-2xl bg-[#F5FAFF] border border-[#CFE5F7] text-[20px] font-semibold text-[#285C87] tabular-nums shadow-[0_2px_0_rgba(147,197,235,0.45)] hover:bg-[#E6F3FF] active:translate-y-[1px] active:bg-[#D4EBFF] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D9AD6]"
          >
            0
          </button>
          <button
            type="button"
            onClick={removeDigit}
            aria-label="Hapus angka"
            disabled={digits.length === 0}
            className="min-h-[48px] sm:min-h-[50px] rounded-2xl bg-[#EDF6FF] border border-[#D4E7F7] text-[#4E7FA8] flex items-center justify-center hover:bg-[#DFEEFD] active:translate-y-[1px] transition-all disabled:opacity-35 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D9AD6]"
          >
            <Delete className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        <p className="mt-5 text-[13.5px] font-semibold text-[#4D779B]">
          {config.clue}
        </p>
      </div>
    </div>
  );
}
