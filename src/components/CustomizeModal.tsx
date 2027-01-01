import { useState, useEffect } from 'react';
import { X, RotateCcw, Check } from 'lucide-react';
import { DEFAULT_CONFIG, type GreetingConfig } from '../types/greeting';

interface CustomizeModalProps {
  open: boolean;
  config: GreetingConfig;
  onClose: () => void;
  onSave: (next: GreetingConfig) => void;
}

export function CustomizeModal({ open, config, onClose, onSave }: CustomizeModalProps) {
  const [passcode, setPasscode] = useState(config.passcode);
  const [clue, setClue] = useState(config.clue);
  const [year, setYear] = useState(config.year);
  const [lockTitle, setLockTitle] = useState(config.lockTitle);
  const [letterText, setLetterText] = useState(config.letterParagraphs.join('\n\n'));
  const [letterSignOff, setLetterSignOff] = useState(config.letterSignOff);
  const [senderName, setSenderName] = useState(config.senderName);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setPasscode(config.passcode);
      setClue(config.clue);
      setYear(config.year);
      setLockTitle(config.lockTitle);
      setLetterText(config.letterParagraphs.join('\n\n'));
      setLetterSignOff(config.letterSignOff);
      setSenderName(config.senderName);
      setError('');
    }
  }, [open, config]);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = passcode.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      setError('Password harus tepat 6 angka (contoh: 010127).');
      return;
    }
    const paragraphs = letterText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    onSave({
      ...config,
      passcode: cleanPin,
      clue: clue.trim() || DEFAULT_CONFIG.clue,
      year: year.trim() || DEFAULT_CONFIG.year,
      lockTitle: lockTitle.trim() || DEFAULT_CONFIG.lockTitle,
      letterParagraphs: paragraphs.length > 0 ? paragraphs : DEFAULT_CONFIG.letterParagraphs,
      letterSignOff: letterSignOff.trim() || DEFAULT_CONFIG.letterSignOff,
      senderName: senderName.trim(),
    });
    onClose();
  };

  const handleReset = () => {
    setPasscode(DEFAULT_CONFIG.passcode);
    setClue(DEFAULT_CONFIG.clue);
    setYear(DEFAULT_CONFIG.year);
    setLockTitle(DEFAULT_CONFIG.lockTitle);
    setLetterText(DEFAULT_CONFIG.letterParagraphs.join('\n\n'));
    setLetterSignOff(DEFAULT_CONFIG.letterSignOff);
    setSenderName(DEFAULT_CONFIG.senderName);
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3F310E]/35 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[88vh] flex flex-col rounded-[28px] bg-[#FFFDF3] border border-[#F0D992] shadow-[0_24px_60px_-20px_rgba(82,60,10,0.35)] overflow-hidden animate-stage-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F3E3B0]">
          <h2 id="customize-title" className="font-display text-lg font-bold text-[#6E5412]">
            Sesuaikan Kejutan
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#8C7029] hover:bg-[#FFF2C4] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="overflow-y-auto letter-scroll px-6 py-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-bold text-[#7A601C]">Password (6 angka)</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value.replace(/\D/g, '').slice(0, 6));
                  setError('');
                }}
                placeholder="010127"
                className="mt-1.5 w-full rounded-xl bg-white border border-[#EBD592] px-3.5 py-2.5 text-sm font-semibold text-[#544010] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E6B838]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-bold text-[#7A601C]">Tahun</span>
              <input
                type="text"
                maxLength={8}
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2027"
                className="mt-1.5 w-full rounded-xl bg-white border border-[#EBD592] px-3.5 py-2.5 text-sm font-semibold text-[#544010] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#E6B838]"
              />
            </label>
          </div>

          {error && <p className="text-xs font-bold text-[#C65353]">{error}</p>}

          <label className="block">
            <span className="text-xs font-bold text-[#7A601C]">Sapaan Awal</span>
            <input
              type="text"
              value={lockTitle}
              onChange={(e) => setLockTitle(e.target.value)}
              placeholder="hallo sayanggg!!"
              className="mt-1.5 w-full rounded-xl bg-white border border-[#EBD592] px-3.5 py-2.5 text-sm font-semibold text-[#544010] focus:outline-none focus:ring-2 focus:ring-[#E6B838]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-[#7A601C]">Clue Password</span>
            <input
              type="text"
              value={clue}
              onChange={(e) => setClue(e.target.value)}
              placeholder="clue: tanggal spesial kitaa 🤍"
              className="mt-1.5 w-full rounded-xl bg-white border border-[#EBD592] px-3.5 py-2.5 text-sm font-semibold text-[#544010] focus:outline-none focus:ring-2 focus:ring-[#E6B838]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold text-[#7A601C]">
              Isi Surat (pisahkan paragraf dengan Enter 2x)
            </span>
            <textarea
              rows={7}
              value={letterText}
              onChange={(e) => setLetterText(e.target.value)}
              className="mt-1.5 w-full rounded-xl bg-white border border-[#EBD592] px-3.5 py-2.5 text-sm leading-relaxed text-[#544010] focus:outline-none focus:ring-2 focus:ring-[#E6B838] resize-y"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-bold text-[#7A601C]">Kalimat Penutup</span>
              <input
                type="text"
                value={letterSignOff}
                onChange={(e) => setLetterSignOff(e.target.value)}
                placeholder="with lots of love,"
                className="mt-1.5 w-full rounded-xl bg-white border border-[#EBD592] px-3.5 py-2.5 text-sm font-semibold text-[#544010] focus:outline-none focus:ring-2 focus:ring-[#E6B838]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-bold text-[#7A601C]">Nama Kamu (opsional)</span>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Kosongkan atau isi namamu"
                className="mt-1.5 w-full rounded-xl bg-white border border-[#EBD592] px-3.5 py-2.5 text-sm font-semibold text-[#544010] focus:outline-none focus:ring-2 focus:ring-[#E6B838]"
              />
            </label>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3E3B0]">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-xs font-bold text-[#8A702A] hover:bg-[#FFF2C6] transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Default
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-full text-xs font-bold text-[#7E6526] bg-[#FFF8E0] border border-[#EAD592] hover:bg-[#FFF0BE] transition-colors whitespace-nowrap"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold text-[#5A420C] bg-[#FDE182] border border-[#E7C252] shadow-[0_3px_0_rgba(222,182,66,0.55)] hover:bg-[#FBD764] active:translate-y-[1px] transition-all whitespace-nowrap"
              >
                <Check className="w-3.5 h-3.5" />
                Simpan
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
