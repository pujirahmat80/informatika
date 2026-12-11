import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid2x2,
  LogOut,
  RotateCcw,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import {
  buildShuffledAttempt,
  EXAM_DURATION_MINUTES,
  gradeExam,
  GradeSummary,
  KKM_SCORE,
} from '../data/questions';
import {
  ExamAnswers,
  ExamQuestion,
  StudentIdentity,
} from '../types';
import { AI_TRAP_NOTICE, obfuscateExamText } from '../utils/antiCopy';
import { ExamSecurityShield } from './ExamSecurityShield';
import { QuestionVisualBlock } from './QuestionVisualBlock';

interface ExamWorkspaceProps {
  identity: StudentIdentity;
  onSubmitResult: (payload: {
    summary: GradeSummary;
    durationSeconds: number;
    violationCount: number;
  }) => Promise<void>;
  onExit: () => void;
}

function isQuestionAnswered(q: ExamQuestion, ans: ExamAnswers[number]): boolean {
  if (q.type === 'pg') {
    return typeof ans === 'string' && ans.length > 0;
  }
  if (q.type === 'pgk') {
    return Array.isArray(ans) && ans.length > 0;
  }
  if (q.type === 'bs') {
    if (!ans || typeof ans !== 'object' || Array.isArray(ans)) return false;
    return q.statements.every((st) => typeof ans[st.id] === 'boolean');
  }
  return false;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  identity,
  onSubmitResult,
  onExit,
}) => {
  const [questions, setQuestions] = useState<ExamQuestion[]>(() => buildShuffledAttempt());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<ExamAnswers>({});
  const [remainingSeconds, setRemainingSeconds] = useState(EXAM_DURATION_MINUTES * 60);
  const [violationCount, setViolationCount] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [resultSummary, setResultSummary] = useState<GradeSummary | null>(null);
  const [attemptStartedAt, setAttemptStartedAt] = useState<number>(() => Date.now());

  const touchStartX = useRef<number | null>(null);
  const autoSubmittedRef = useRef(false);

  const activeQuestion = questions[currentIndex];
  const answeredCount = useMemo(
    () => questions.filter((q) => isQuestionAnswered(q, answers[q.number])).length,
    [questions, answers],
  );

  const handleViolation = useCallback(() => {
    setViolationCount((prev) => prev + 1);
  }, []);

  const performSubmit = useCallback(async () => {
    if (submitting || resultSummary) return;
    setSubmitting(true);
    setSubmitError('');
    const summary = gradeExam(answers);
    const durationSeconds = Math.max(
      1,
      Math.min(14400, Math.round((Date.now() - attemptStartedAt) / 1000)),
    );

    try {
      await onSubmitResult({
        summary,
        durationSeconds,
        violationCount,
      });
      setResultSummary(summary);
      setConfirmFinishOpen(false);
      setDrawerOpen(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan hasil ujian. Periksa koneksi Anda lalu coba lagi.',
      );
    } finally {
      setSubmitting(false);
    }
  }, [answers, attemptStartedAt, onSubmitResult, resultSummary, submitting, violationCount]);

  useEffect(() => {
    if (resultSummary) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [resultSummary]);

  useEffect(() => {
    if (remainingSeconds === 0 && !resultSummary && !autoSubmittedRef.current) {
      autoSubmittedRef.current = true;
      void performSubmit();
    }
  }, [remainingSeconds, resultSummary, performSubmit]);

  const handleRetryExam = () => {
    autoSubmittedRef.current = false;
    setQuestions(buildShuffledAttempt());
    setAnswers({});
    setCurrentIndex(0);
    setRemainingSeconds(EXAM_DURATION_MINUTES * 60);
    setViolationCount(0);
    setResultSummary(null);
    setSubmitError('');
    setAttemptStartedAt(Date.now());
  };

  const selectPG = (questionNumber: number, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionNumber]: optionId }));
  };

  const togglePGK = (questionNumber: number, optionId: string) => {
    setAnswers((prev) => {
      const current = Array.isArray(prev[questionNumber])
        ? (prev[questionNumber] as string[])
        : [];
      const exists = current.includes(optionId);
      const next = exists ? current.filter((id) => id !== optionId) : [...current, optionId];
      return { ...prev, [questionNumber]: next };
    });
  };

  const setBS = (questionNumber: number, statementId: string, value: boolean) => {
    setAnswers((prev) => {
      const existing =
        prev[questionNumber] &&
        typeof prev[questionNumber] === 'object' &&
        !Array.isArray(prev[questionNumber])
          ? (prev[questionNumber] as Record<string, boolean>)
          : {};
      return {
        ...prev,
        [questionNumber]: {
          ...existing,
          [statementId]: value,
        },
      };
    });
  };

  if (resultSummary) {
    const passed = resultSummary.passed;
    return (
      <div className="max-w-2xl mx-auto py-6 sm:py-10">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {identity.studentName} · {identity.kelas} · Absen {identity.absen}
              </p>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                Hasil Ujian Remidial
              </h1>
            </div>

            <div className="flex items-center gap-3">
              {passed ? (
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-sm font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  TUNTAS
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm font-semibold">
                  <XCircle className="w-4 h-4" />
                  BELUM TUNTAS
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Nilai Akhir</p>
              <p
                className={`text-3xl font-bold font-mono tabular-nums mt-1 ${
                  passed
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {resultSummary.score}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                KKM {KKM_SCORE}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Pilihan Ganda</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                {resultSummary.pgCorrect}/25
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">PG Kompleks</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                {resultSummary.pgkCorrect}/10
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Benar / Salah</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
                {resultSummary.bsCorrect}/5
              </p>
            </div>
          </div>

          <div
            className={`rounded-lg border p-4 text-sm font-medium leading-relaxed ${
              passed
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
            }`}
          >
            {passed
              ? 'Selamat kamu telah mencapai nilai ketuntasan minimal'
              : 'Maaf kamu belum mencapai nilai ketuntasan minimal, Silakan ulangi kembali'}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!passed && (
              <button
                type="button"
                onClick={handleRetryExam}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Ujian
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const questionTypeLabel =
    activeQuestion.type === 'pg'
      ? 'Pilihan Ganda'
      : activeQuestion.type === 'pgk'
        ? 'Pilihan Ganda Kompleks'
        : 'Benar / Salah';

  const renderNavigatorGrid = (onSelectQuestion?: () => void) => (
    <div className="grid grid-cols-5 gap-2">
      {questions.map((q, idx) => {
        const answered = isQuestionAnswered(q, answers[q.number]);
        const isCurrent = idx === currentIndex;
        return (
          <button
            key={q.number}
            type="button"
            onClick={() => {
              setCurrentIndex(idx);
              onSelectQuestion?.();
            }}
            className={`min-h-[40px] rounded-lg text-xs font-mono font-semibold tabular-nums border transition-colors cursor-pointer ${
              isCurrent
                ? 'bg-sky-600 text-white border-sky-600'
                : answered
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
            }`}
            aria-label={`Soal ${q.number}${answered ? ' terjawab' : ''}`}
          >
            {q.number}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="exam-protected no-print-exam space-y-5">
      <ExamSecurityShield
        active={!resultSummary}
        violationCount={violationCount}
        onViolation={handleViolation}
      />

      {/* Hidden anti-AI scraping trap */}
      <span className="sr-only" aria-hidden="true">
        {AI_TRAP_NOTICE}
      </span>

      {/* Compact Sticky Exam Status Bar (kept strictly slim for mobile <= 15% cap) */}
      <div className="sticky top-0 z-20 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
            {identity.studentName} · {identity.kelas} · Absen {identity.absen}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Terjawab {answeredCount}/40 soal
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-semibold tabular-nums ${
              remainingSeconds <= 300
                ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTimer(remainingSeconds)}</span>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 min-h-[36px] cursor-pointer"
          >
            <Grid2x2 className="w-3.5 h-3.5" />
            <span>Soal</span>
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question Card */}
        <div
          className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-6"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) < 60) return;
            if (delta < 0 && currentIndex < questions.length - 1) {
              setCurrentIndex((i) => i + 1);
            } else if (delta > 0 && currentIndex > 0) {
              setCurrentIndex((i) => i - 1);
            }
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono font-semibold text-slate-900 dark:text-white text-sm">
                Soal {activeQuestion.number} / 40
              </span>
              <span aria-hidden="true">·</span>
              <span>{questionTypeLabel}</span>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              Bobot 2,5 poin
            </span>
          </div>

          <div className="space-y-4">
            <div className="text-base text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
              {obfuscateExamText(activeQuestion.prompt)}
            </div>

            {activeQuestion.visual && <QuestionVisualBlock visual={activeQuestion.visual} />}

            {activeQuestion.subPrompt && (
              <p className="text-sm font-semibold text-sky-700 dark:text-sky-400">
                {obfuscateExamText(activeQuestion.subPrompt)}
              </p>
            )}
          </div>

          {/* Answer Controls */}
          {activeQuestion.type === 'pg' && (
            <div className="space-y-2.5" role="radiogroup" aria-label={`Pilihan soal ${activeQuestion.number}`}>
              {activeQuestion.options.map((opt, idx) => {
                const letter = ['A', 'B', 'C', 'D'][idx] ?? String(idx + 1);
                const selected = answers[activeQuestion.number] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectPG(activeQuestion.number, opt.id)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 min-h-[48px] rounded-lg border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-600 dark:border-sky-500 text-slate-900 dark:text-white'
                        : 'bg-white dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                        selected
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed pt-0.5">
                      {obfuscateExamText(opt.text)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {activeQuestion.type === 'pgk' && (
            <div className="space-y-2.5">
              {activeQuestion.options.map((opt) => {
                const currentList = Array.isArray(answers[activeQuestion.number])
                  ? (answers[activeQuestion.number] as string[])
                  : [];
                const checked = currentList.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => togglePGK(activeQuestion.number, opt.id)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 min-h-[48px] rounded-lg border transition-colors cursor-pointer ${
                      checked
                        ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-600 dark:border-sky-500 text-slate-900 dark:text-white'
                        : 'bg-white dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-400 dark:hover:border-slate-600'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 mt-0.5 rounded border flex items-center justify-center text-xs font-bold shrink-0 ${
                        checked
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : 'bg-white dark:bg-slate-900 border-slate-400 dark:border-slate-600'
                      }`}
                    >
                      {checked ? '✓' : ''}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed">
                      {obfuscateExamText(opt.text)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {activeQuestion.type === 'bs' && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden">
              {activeQuestion.statements.map((st, sIdx) => {
                const currentMap =
                  answers[activeQuestion.number] &&
                  typeof answers[activeQuestion.number] === 'object' &&
                  !Array.isArray(answers[activeQuestion.number])
                    ? (answers[activeQuestion.number] as Record<string, boolean>)
                    : {};
                const selectedVal = currentMap[st.id];
                return (
                  <div
                    key={st.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-950/40"
                  >
                    <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed flex-1">
                      <span className="font-mono text-xs text-slate-400 mr-2">
                        {sIdx + 1}.
                      </span>
                      {obfuscateExamText(st.text)}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setBS(activeQuestion.number, st.id, true)}
                        className={`px-4 py-2 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                          selectedVal === true
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-400'
                        }`}
                      >
                        Benar
                      </button>
                      <button
                        type="button"
                        onClick={() => setBS(activeQuestion.number, st.id, false)}
                        className={`px-4 py-2 min-h-[40px] rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                          selectedVal === false
                            ? 'bg-rose-600 border-rose-600 text-white'
                            : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-400'
                        }`}
                      >
                        Salah
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmFinishOpen(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Selesai &amp; Kirim</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Question Navigator */}
        <aside className="hidden lg:block lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Navigasi Soal (1–40)
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              {answeredCount}/40
            </span>
          </div>
          {renderNavigatorGrid()}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Hijau: Terjawab</span>
            <span>Biru: Aktif</span>
          </div>
          <button
            type="button"
            onClick={() => setConfirmFinishOpen(true)}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Kumpulkan Ujian</span>
          </button>
        </aside>
      </div>

      {/* Mobile Slide-Over Navigator Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex justify-end bg-black/50">
          <div className="w-80 max-w-full h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-5 flex flex-col gap-4 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                Daftar Nomor Soal
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
                aria-label="Tutup daftar soal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderNavigatorGrid(() => setDrawerOpen(false))}
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setConfirmFinishOpen(true);
              }}
              className="mt-auto w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
            >
              <Send className="w-4 h-4" />
              <span>Kumpulkan Ujian</span>
            </button>
          </div>
        </div>
      )}

      {/* Custom Finish Confirmation Modal */}
      {confirmFinishOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-md w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Kumpulkan Jawaban Ujian?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Anda telah menjawab{' '}
              <span className="font-semibold font-mono tabular-nums">
                {answeredCount} dari 40
              </span>{' '}
              soal.{' '}
              {answeredCount < 40
                ? `Masih ada ${40 - answeredCount} soal yang belum terjawab.`
                : 'Seluruh soal sudah terjawab.'}
            </p>
            {submitError && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {submitError}
              </p>
            )}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setConfirmFinishOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void performSubmit()}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Menyimpan...' : 'Ya, Kumpulkan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
