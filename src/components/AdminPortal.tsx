import React, { useEffect, useMemo, useState } from 'react';
import {
  User,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Download,
  LogIn,
  LogOut,
  MessageSquarePlus,
  Search,
  ShieldAlert,
  Trash2,
  XCircle,
} from 'lucide-react';
import * as XLSX from 'xlsx';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import { ExamResultRecord, KELAS_OPTIONS } from '../types';

interface AdminPortalProps {
  authReady: boolean;
  user: User | null;
}

function formatDateTime(ms: number): string {
  if (!ms) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(ms));
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}d`;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ authReady, user }) => {
  const [records, setRecords] = useState<ExamResultRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [kelasFilter, setKelasFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PASSED' | 'FAILED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [editingNoteRecord, setEditingNoteRecord] = useState<ExamResultRecord | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const [deletingRecord, setDeletingRecord] = useState<ExamResultRecord | null>(null);
  const [deletingBusy, setDeletingBusy] = useState(false);

  const isAuthorizedAdmin =
    Boolean(user) &&
    user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
    user?.emailVerified === true;

  useEffect(() => {
    if (!authReady || !isAuthorizedAdmin) {
      setRecords([]);
      return;
    }

    setLoading(true);
    const path = 'exam_results';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(200));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: ExamResultRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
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
            teacherNote: String(data.teacherNote ?? ''),
            createdAtMs: data.createdAt?.toMillis ? data.createdAt.toMillis() : 0,
            updatedAtMs: data.updatedAt?.toMillis ? data.updatedAt.toMillis() : 0,
          };
        });
        setRecords(list);
        setLoading(false);
      },
      (err) => {
        setLoading(false);
        handleFirestoreError(err, OperationType.LIST, path);
      },
    );

    return unsubscribe;
  }, [authReady, isAuthorizedAdmin]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      if (kelasFilter !== 'ALL' && rec.kelas !== kelasFilter) return false;
      if (statusFilter === 'PASSED' && !rec.passed) return false;
      if (statusFilter === 'FAILED' && rec.passed) return false;
      if (q) {
        const matchName = rec.studentName.toLowerCase().includes(q);
        const matchAbsen = String(rec.absen).includes(q);
        if (!matchName && !matchAbsen) return false;
      }
      return true;
    });
  }, [records, kelasFilter, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const total = filteredRecords.length;
    const passed = filteredRecords.filter((r) => r.passed).length;
    const failed = total - passed;
    const avg =
      total > 0
        ? (filteredRecords.reduce((acc, r) => acc + r.score, 0) / total).toFixed(1)
        : '0.0';
    const passRate = total > 0 ? Math.round((passed / total) * 100) : 0;
    return { total, passed, failed, avg, passRate };
  }, [filteredRecords]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Gagal masuk dengan akun Google.',
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNoteRecord) return;
    setSavingNote(true);
    const trimmed = noteDraft.trim().slice(0, 500);
    const path = `exam_results/${editingNoteRecord.id}`;
    try {
      await updateDoc(doc(db, 'exam_results', editingNoteRecord.id), {
        teacherNote: trimmed,
        updatedAt: serverTimestamp(),
      });
      setEditingNoteRecord(null);
      setNoteDraft('');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    } finally {
      setSavingNote(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingRecord) return;
    setDeletingBusy(true);
    const path = `exam_results/${deletingRecord.id}`;
    try {
      await deleteDoc(doc(db, 'exam_results', deletingRecord.id));
      setDeletingRecord(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    } finally {
      setDeletingBusy(false);
    }
  };

  const handleExportExcel = () => {
    const rows = filteredRecords.map((rec, idx) => ({
      No: idx + 1,
      'Nama Lengkap': rec.studentName,
      Kelas: rec.kelas,
      'No Absen': rec.absen,
      Nilai: rec.score,
      Status: rec.passed ? 'TUNTAS' : 'BELUM TUNTAS',
      'Benar Total': `${rec.correctCount}/40`,
      'Benar PG': rec.pgCorrect,
      'Benar PGK': rec.pgkCorrect,
      'Benar B/S': rec.bsCorrect,
      Durasi: formatDuration(rec.durationSeconds),
      'Peringatan Fokus': rec.violationCount,
      'Waktu Selesai': formatDateTime(rec.createdAtMs),
      'Catatan Guru': rec.teacherNote,
    }));

    const ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [
      { wch: 5 },
      { wch: 28 },
      { wch: 10 },
      { wch: 10 },
      { wch: 8 },
      { wch: 14 },
      { wch: 12 },
      { wch: 10 },
      { wch: 10 },
      { wch: 10 },
      { wch: 12 },
      { wch: 16 },
      { wch: 18 },
      { wch: 34 },
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Rekap Remidial');
    const dateStamp = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `Rekap_Remidial_ASAS1_Informatika_VII_${dateStamp}.xlsx`);
  };

  if (!authReady) {
    return (
      <div className="max-w-md mx-auto py-12 text-center text-sm text-slate-500 dark:text-slate-400">
        Memeriksa sesi admin...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-10">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 text-center">
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Portal Admin Guru
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Masuk menggunakan akun Google guru ({ADMIN_EMAIL}) untuk melihat rekap nilai real-time, mengirim catatan, dan mengekspor Excel.
            </p>
          </div>
          {authError && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={() => void handleGoogleSignIn()}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Masuk dengan Google</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <div className="max-w-md mx-auto py-10">
        <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-white dark:bg-slate-900 p-6 space-y-4 text-center">
          <ShieldAlert className="w-9 h-9 mx-auto text-rose-600 dark:text-rose-400" />
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            Akses Ditolak
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Akun <span className="font-mono">{user.email}</span> tidak memiliki izin admin. Portal ini khusus untuk{' '}
            <span className="font-mono font-semibold">{ADMIN_EMAIL}</span>.
          </p>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-100 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 py-2">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Portal Admin · Rekap Remidial Informatika VII
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Masuk sebagai {user.email} · Pembaruan otomatis real-time
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={filteredRecords.length === 0}
            onClick={handleExportExcel}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor Excel (.xlsx)</span>
          </button>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Percobaan</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
            {stats.total}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Tuntas (≥ 80)</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400 mt-1">
            {stats.passed}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Belum Tuntas</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-rose-600 dark:text-rose-400 mt-1">
            {stats.failed}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Rata-rata Nilai</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white mt-1">
            {stats.avg}
          </p>
        </div>
        <div className="col-span-2 lg:col-span-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Ketuntasan</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-sky-600 dark:text-sky-400 mt-1">
            {stats.passRate}%
          </p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={kelasFilter}
            onChange={(e) => setKelasFilter(e.target.value)}
            aria-label="Filter kelas"
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">Semua Kelas</option>
            {KELAS_OPTIONS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {(
              [
                { key: 'ALL', label: 'Semua' },
                { key: 'PASSED', label: 'Tuntas' },
                { key: 'FAILED', label: 'Belum Tuntas' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  statusFilter === tab.key
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama atau no. absen..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Results Table */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Memuat data ujian...
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="p-10 text-center space-y-1">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Belum ada data yang sesuai filter
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Data hasil ujian siswa akan muncul di tabel ini secara otomatis.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-4">Nama Siswa</th>
                  <th className="py-3 px-3">Kelas</th>
                  <th className="py-3 px-3 text-right">Absen</th>
                  <th className="py-3 px-3 text-right">Nilai</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Rincian Benar</th>
                  <th className="py-3 px-3">Waktu</th>
                  <th className="py-3 px-3">Catatan Guru</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredRecords.map((rec) => (
                  <tr
                    key={rec.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                      <div>{rec.studentName}</div>
                      {rec.violationCount > 0 && (
                        <div className="text-[11px] font-mono text-amber-600 dark:text-amber-400 tabular-nums">
                          Fokus keluar: {rec.violationCount}x
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-slate-700 dark:text-slate-300">
                      {rec.kelas}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {rec.absen}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                      {rec.score}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      {rec.passed ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          TUNTAS
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400">
                          <XCircle className="w-3.5 h-3.5" />
                          BELUM
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {rec.correctCount}/40 ({rec.pgCorrect}·{rec.pgkCorrect}·{rec.bsCorrect})
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap tabular-nums">
                      <div>{formatDateTime(rec.createdAtMs)}</div>
                      <div className="font-mono">{formatDuration(rec.durationSeconds)}</div>
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-600 dark:text-slate-300 max-w-[220px]">
                      {rec.teacherNote ? (
                        <span className="line-clamp-2">{rec.teacherNote}</span>
                      ) : (
                        <span className="text-slate-400 dark:text-slate-500">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteRecord(rec);
                            setNoteDraft(rec.teacherNote);
                          }}
                          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-sky-600 dark:text-sky-400 cursor-pointer"
                          title="Kirim / Edit Catatan Guru"
                          aria-label={`Kirim catatan untuk ${rec.studentName}`}
                        >
                          <MessageSquarePlus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingRecord(rec)}
                          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-rose-600 dark:text-rose-400 cursor-pointer"
                          title="Hapus Data"
                          aria-label={`Hapus data ${rec.studentName}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Teacher Note Modal */}
      {editingNoteRecord && (
        <div
          className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={(e) => void handleSaveNote(e)}
            className="max-w-md w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Kirim Catatan Guru
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {editingNoteRecord.studentName} · {editingNoteRecord.kelas} · Nilai{' '}
                {editingNoteRecord.score}
              </p>
            </div>
            <textarea
              rows={4}
              maxLength={500}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Tulis pesan umpan balik atau arahan remidial untuk siswa..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Muncul real-time di tab Notifikasi siswa</span>
              <span className="font-mono tabular-nums">{noteDraft.length}/500</span>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={savingNote}
                onClick={() => setEditingNoteRecord(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={savingNote}
                className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
              >
                {savingNote ? 'Menyimpan...' : 'Simpan Catatan'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingRecord && (
        <div
          className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-w-sm w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Hapus Data Ujian?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Riwayat ujian atas nama{' '}
              <span className="font-semibold">{deletingRecord.studentName}</span> (
              {deletingRecord.kelas}, nilai {deletingRecord.score}) akan dihapus permanen.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeletingRecord(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => void handleConfirmDelete()}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
              >
                {deletingBusy ? 'Menghapus...' : 'Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
