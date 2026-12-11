import React from 'react';
import { Bell, BellRing, CheckCircle2, MessageSquareText, XCircle } from 'lucide-react';
import { ExamResultRecord } from '../types';

interface NotificationsTabProps {
  records: ExamResultRecord[];
  loading: boolean;
  browserPermission: NotificationPermission | 'unsupported';
  onRequestBrowserPermission: () => void;
}

function formatDateTime(ms: number): string {
  if (!ms) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(ms));
}

export const NotificationsTab: React.FC<NotificationsTabProps> = ({
  records,
  loading,
  browserPermission,
  onRequestBrowserPermission,
}) => {
  return (
    <div className="max-w-3xl mx-auto py-4 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Notifikasi &amp; Riwayat Nilai
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Hasil ujian dan catatan tambahan dari guru tersinkronisasi secara real-time.
          </p>
        </div>

        {browserPermission !== 'unsupported' && (
          <button
            type="button"
            disabled={browserPermission === 'granted'}
            onClick={onRequestBrowserPermission}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              browserPermission === 'granted'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-sky-500 cursor-pointer'
            }`}
          >
            {browserPermission === 'granted' ? (
              <>
                <BellRing className="w-4 h-4" />
                <span>Notifikasi Browser Aktif</span>
              </>
            ) : (
              <>
                <Bell className="w-4 h-4" />
                <span>Aktifkan Notifikasi Browser</span>
              </>
            )}
          </button>
        )}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-28 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 animate-pulse"
            />
          ))}
        </div>
      ) : records.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
          <Bell className="w-8 h-8 mx-auto text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Belum Ada Riwayat Ujian di Perangkat Ini
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Setelah Anda menyelesaikan ujian remidial, skor otomatis dan catatan guru akan muncul langsung di halaman ini.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((rec) => (
            <div
              key={rec.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                      {rec.studentName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{rec.kelas}</span>
                    <span aria-hidden="true">·</span>
                    <span>Absen {rec.absen}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {formatDateTime(rec.createdAtMs)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                    {rec.score}
                  </span>
                  {rec.passed ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      TUNTAS
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold">
                      <XCircle className="w-3.5 h-3.5" />
                      BELUM TUNTAS
                    </span>
                  )}
                </div>
              </div>

              <div className="text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                Benar: {rec.correctCount}/40 (PG {rec.pgCorrect}/25 · PGK {rec.pgkCorrect}/10 · B/S{' '}
                {rec.bsCorrect}/5)
              </div>

              {rec.teacherNote ? (
                <div className="rounded-lg border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 p-3.5 flex items-start gap-2.5">
                  <MessageSquareText className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-sky-900 dark:text-sky-200">
                      Catatan Guru
                    </p>
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {rec.teacherNote}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  Belum ada catatan tambahan dari guru.
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
