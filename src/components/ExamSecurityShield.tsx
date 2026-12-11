import React, { useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';

interface ExamSecurityShieldProps {
  active: boolean;
  violationCount: number;
  onViolation: () => void;
}

export const ExamSecurityShield: React.FC<ExamSecurityShieldProps> = ({
  active,
  violationCount,
  onViolation,
}) => {
  const [blackoutReason, setBlackoutReason] = useState<string | null>(null);

  useEffect(() => {
    if (!active) {
      setBlackoutReason(null);
      return;
    }

    const triggerBlackout = (reason: string) => {
      setBlackoutReason(reason);
      onViolation();
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      e.preventDefault();
      triggerBlackout('Penyalinan teks soal tidak diperbolehkan selama ujian.');
    };

    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      if (
        e.key === 'PrintScreen' ||
        e.key === 'F12' ||
        (ctrlOrMeta && ['c', 'x', 'u', 's', 'p'].includes(key)) ||
        (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c', 's'].includes(key)) ||
        (e.metaKey && e.shiftKey && ['3', '4', '5'].includes(key))
      ) {
        e.preventDefault();
        triggerBlackout('Tombol pintas terlarang atau tangkapan layar terdeteksi.');
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerBlackout('Anda berpindah tab atau meninggalkan jendela ujian.');
      }
    };

    const handleWindowBlur = () => {
      triggerBlackout('Fokus jendela ujian teralihkan ke aplikasi lain.');
    };

    const handleBeforePrint = () => {
      triggerBlackout('Pencetakan halaman ujian diblokir oleh sistem keamanan.');
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopyOrCut);
    document.addEventListener('cut', handleCopyOrCut);
    document.addEventListener('selectstart', handleSelectStart);
    window.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('beforeprint', handleBeforePrint);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopyOrCut);
      document.removeEventListener('cut', handleCopyOrCut);
      document.removeEventListener('selectstart', handleSelectStart);
      window.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('beforeprint', handleBeforePrint);
    };
  }, [active, onViolation]);

  if (!active || !blackoutReason) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black flex items-center justify-center p-6 text-white"
      role="dialog"
      aria-modal="true"
      aria-labelledby="security-blackout-title"
    >
      <div className="max-w-md w-full rounded-xl border border-slate-800 bg-slate-950 p-6 text-center space-y-4">
        <div className="mx-auto w-12 h-12 rounded-full bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 id="security-blackout-title" className="text-lg font-semibold">
          Layar Ujian Dikunci Sementara
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">{blackoutReason}</p>
        <p className="text-xs font-mono text-amber-400 tabular-nums">
          Peringatan fokus tercatat: {violationCount} kali
        </p>
        <button
          type="button"
          onClick={() => setBlackoutReason(null)}
          className="w-full py-3 px-4 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-colors"
        >
          Kembali ke Ujian
        </button>
      </div>
    </div>
  );
};
