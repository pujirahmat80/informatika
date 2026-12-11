import React, { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { Bell, CheckCircle2, Info, Moon, Sun, X, XCircle } from 'lucide-react';
import { AdminPortal } from './components/AdminPortal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExamWorkspace } from './components/ExamWorkspace';
import { NotificationsTab } from './components/NotificationsTab';
import { StudentLoginCard } from './components/StudentLoginCard';
import { GradeSummary } from './data/questions';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import {
  AppBannerNotification,
  ExamResultRecord,
  StudentIdentity,
} from './types';

type ActiveTab = 'exam' | 'notifications' | 'admin';

const STORAGE_KEYS = {
  theme: 'inf7_theme_override',
  deviceId: 'inf7_device_id',
  identity: 'inf7_student_identity',
  resultIds: 'inf7_result_ids',
};

function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`;
}

function getOrCreateDeviceId(): string {
  try {
    const existing = window.localStorage.getItem(STORAGE_KEYS.deviceId);
    if (existing && /^[a-zA-Z0-9_-]{8,128}$/.test(existing)) {
      return existing;
    }
    const created = generateSafeId('dev');
    window.localStorage.setItem(STORAGE_KEYS.deviceId, created);
    return created;
  } catch {
    return generateSafeId('dev');
  }
}

function loadStoredIdentity(): StudentIdentity | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.identity);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudentIdentity;
    if (parsed && parsed.studentName && parsed.kelas && parsed.absen) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function loadStoredResultIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.resultIds);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string' && /^[a-zA-Z0-9_-]{6,128}$/.test(id)).slice(0, 15);
    }
    return [];
  } catch {
    return [];
  }
}

function AppContent() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('exam');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const [deviceId] = useState<string>(() => getOrCreateDeviceId());
  const [savedIdentity, setSavedIdentity] = useState<StudentIdentity | null>(() =>
    loadStoredIdentity(),
  );
  const [activeStudent, setActiveStudent] = useState<StudentIdentity | null>(null);
  const [resultIds, setResultIds] = useState<string[]>(() => loadStoredResultIds());
  const [myResultsMap, setMyResultsMap] = useState<Record<string, ExamResultRecord>>({});
  const [loadingResults, setLoadingResults] = useState(false);

  const [banners, setBanners] = useState<AppBannerNotification[]>([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [browserPermission, setBrowserPermission] = useState<NotificationPermission | 'unsupported'>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
    return window.Notification.permission;
  });

  const previousNotesRef = useRef<Record<string, string>>({});

  // Sync dark mode class on <html> and listen to OS theme changes if user hasn't manually toggled
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (!window.localStorage.getItem(STORAGE_KEYS.theme)) {
          setDarkMode(e.matches);
        }
      } catch {
        setDarkMode(e.matches);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEYS.theme, next ? 'dark' : 'light');
      } catch {
        // Ignore storage restriction
      }
      return next;
    });
  };

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const pushBannerAndBrowserNotif = useCallback(
    (title: string, message: string, variant: AppBannerNotification['variant']) => {
      const notif: AppBannerNotification = {
        id: generateSafeId('bn'),
        title,
        message,
        variant,
        timestamp: Date.now(),
      };
      setBanners((prev) => [notif, ...prev].slice(0, 3));
      setUnreadNotifications((prev) => prev + 1);

      if (typeof window !== 'undefined' && 'Notification' in window && window.Notification.permission === 'granted') {
        try {
          new window.Notification(title, { body: message });
        } catch {
          // Ignore browser notification errors in restricted contexts
        }
      }
    },
    [],
  );

  // Real-time listeners for this device's submitted exam results (including live teacher notes)
  const resultIdsKey = resultIds.join(',');
  useEffect(() => {
    if (resultIds.length === 0) {
      setMyResultsMap({});
      setLoadingResults(false);
      return;
    }

    setLoadingResults(true);
    const unsubscribers = resultIds.map((id) =>
      onSnapshot(
        doc(db, 'exam_results', id),
        (snap) => {
          setLoadingResults(false);
          if (!snap.exists()) {
            setMyResultsMap((prev) => {
              const next = { ...prev };
              delete next[id];
              return next;
            });
            return;
          }
          const data = snap.data();
          const note = String(data.teacherNote ?? '');
          const prevNote = previousNotesRef.current[id];
          if (prevNote !== undefined && note && note !== prevNote) {
            pushBannerAndBrowserNotif(
              `Catatan Guru untuk ${String(data.studentName ?? 'Siswa')}`,
              note,
              'info',
            );
          }
          previousNotesRef.current[id] = note;

          const record: ExamResultRecord = {
            id: snap.id,
            studentName: String(data.studentName ?? ''),
            kelas: data.kelas,
            absen: Number(data.absen ?? 0),
            deviceId: String(data.deviceId ?? ''),
            score: Number(data.score ?? 0),
            correctCount: Number(data.correctCount ?? 0),
            pgCorrect: Number(data.pgCorrect ?? 0),
            pgkCorrect: Number(data.pgkCorrect ?? 0),
            bsCorrect: Number(data.bsCorrect ?? 0),
            totalQuestions: Number(data.totalQuestions ?? 40),
            passed: Boolean(data.passed),
            durationSeconds: Number(data.durationSeconds ?? 0),
            violationCount: Number(data.violationCount ?? 0),
            teacherNote: note,
            createdAtMs: data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now(),
            updatedAtMs: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : Date.now(),
          };
          setMyResultsMap((prev) => ({ ...prev, [id]: record }));
        },
        (err) => {
          setLoadingResults(false);
          handleFirestoreError(err, OperationType.GET, `exam_results/${id}`);
        },
      ),
    );

    return () => {
      unsubscribers.forEach((u) => u());
    };
  }, [resultIdsKey, pushBannerAndBrowserNotif]); // eslint-disable-line react-hooks/exhaustive-deps

  const sortedMyResults = Object.values(myResultsMap).sort(
    (a, b) => b.createdAtMs - a.createdAtMs,
  );

  const handleStartExam = (identity: StudentIdentity) => {
    setSavedIdentity(identity);
    setActiveStudent(identity);
    try {
      window.localStorage.setItem(STORAGE_KEYS.identity, JSON.stringify(identity));
    } catch {
      // Ignore storage error
    }
  };

  const handleSubmitExamResult = useCallback(
    async ({
      summary,
      durationSeconds,
      violationCount,
    }: {
      summary: GradeSummary;
      durationSeconds: number;
      violationCount: number;
    }) => {
      if (!activeStudent) return;
      const resultId = generateSafeId('res');
      const path = `exam_results/${resultId}`;
      const sanitizedName = activeStudent.studentName.trim().slice(0, 80);

      try {
        await setDoc(doc(db, 'exam_results', resultId), {
          id: resultId,
          studentName: sanitizedName,
          kelas: activeStudent.kelas,
          absen: activeStudent.absen,
          deviceId,
          score: summary.score,
          correctCount: summary.correctCount,
          pgCorrect: summary.pgCorrect,
          pgkCorrect: summary.pgkCorrect,
          bsCorrect: summary.bsCorrect,
          totalQuestions: summary.totalQuestions,
          passed: summary.passed,
          durationSeconds: Math.max(0, Math.min(14400, Math.round(durationSeconds))),
          violationCount: Math.max(0, Math.min(500, Math.round(violationCount))),
          teacherNote: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        previousNotesRef.current[resultId] = '';
        setResultIds((prev) => {
          const next = [resultId, ...prev].slice(0, 15);
          try {
            window.localStorage.setItem(STORAGE_KEYS.resultIds, JSON.stringify(next));
          } catch {
            // Ignore storage restriction
          }
          return next;
        });

        pushBannerAndBrowserNotif(
          summary.passed ? 'Nilai Ujian Tuntas' : 'Nilai Belum Tuntas',
          `${sanitizedName} (${activeStudent.kelas}) memperoleh nilai ${summary.score}.`,
          summary.passed ? 'success' : 'warning',
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [activeStudent, deviceId, pushBannerAndBrowserNotif],
  );

  const handleRequestBrowserPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    try {
      const perm = await window.Notification.requestPermission();
      setBrowserPermission(perm);
    } catch {
      // Ignore permission rejection
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* 3-Zone Single-Row Top Bar */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('exam')}
            className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            ASAS I Informatika VII
          </button>

          <nav className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('exam')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'exam'
                  ? 'border-sky-600 text-sky-700 dark:text-sky-400 font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Ujian
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('notifications');
                setUnreadNotifications(0);
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                activeTab === 'notifications'
                  ? 'border-sky-600 text-sky-700 dark:text-sky-400 font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Notifikasi</span>
              {unreadNotifications > 0 && (
                <span className="font-mono text-xs text-sky-600 dark:text-sky-400 tabular-nums">
                  ({unreadNotifications})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'admin'
                  ? 'border-sky-600 text-sky-700 dark:text-sky-400 font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Portal Admin
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Malam'}
              title={darkMode ? 'Mode Terang' : 'Mode Malam'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Mode Terang</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-600" />
                  <span className="hidden sm:inline">Mode Malam</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Real-Time In-App Notification Banners */}
      {banners.length > 0 && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-4 space-y-2">
          {banners.map((b) => (
            <div
              key={b.id}
              className={`rounded-xl border px-4 py-3 flex items-start justify-between gap-3 ${
                b.variant === 'success'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100'
                  : b.variant === 'warning'
                    ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-100'
                    : 'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-100'
              }`}
            >
              <div className="flex items-start gap-2.5 text-sm">
                {b.variant === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                ) : b.variant === 'warning' ? (
                  <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
                ) : (
                  <Info className="w-4 h-4 mt-0.5 shrink-0" />
                )}
                <div>
                  <p className="font-semibold">{b.title}</p>
                  <p className="text-xs opacity-90 mt-0.5">{b.message}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBanners((prev) => prev.filter((item) => item.id !== b.id))}
                className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/10 shrink-0 cursor-pointer"
                aria-label="Tutup notifikasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'exam' &&
          (!activeStudent ? (
            <StudentLoginCard
              initialIdentity={savedIdentity}
              onStartExam={handleStartExam}
            />
          ) : (
            <ExamWorkspace
              identity={activeStudent}
              onSubmitResult={handleSubmitExamResult}
              onExit={() => setActiveStudent(null)}
            />
          ))}

        {activeTab === 'notifications' && (
          <NotificationsTab
            records={sortedMyResults}
            loading={loadingResults}
            browserPermission={browserPermission}
            onRequestBrowserPermission={() => void handleRequestBrowserPermission()}
          />
        )}

        {activeTab === 'admin' && (
          <AdminPortal authReady={authReady} user={user} />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-4 px-4 sm:px-6 text-center text-xs text-slate-500 dark:text-slate-400">
        SMP Negeri 1 Wonosari · Assesmen Sumatif Akhir Semester I Informatika Kelas VII (2026/2027)
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
