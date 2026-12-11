import React, { useState } from 'react';
import { ArrowRight, BookOpenCheck, Clock, ShieldCheck } from 'lucide-react';
import { KELAS_OPTIONS, KelasOption, StudentIdentity } from '../types';

interface StudentLoginCardProps {
  initialIdentity: StudentIdentity | null;
  onStartExam: (identity: StudentIdentity) => void;
}

export const StudentLoginCard: React.FC<StudentLoginCardProps> = ({
  initialIdentity,
  onStartExam,
}) => {
  const [studentName, setStudentName] = useState(initialIdentity?.studentName ?? '');
  const [kelas, setKelas] = useState<KelasOption>(initialIdentity?.kelas ?? 'VII A');
  const [absen, setAbsen] = useState(initialIdentity ? String(initialIdentity.absen) : '');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = studentName.trim();
    const parsedAbsen = Number.parseInt(absen, 10);

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      setError('Masukkan nama lengkap minimal 2 karakter.');
      return;
    }
    if (!Number.isInteger(parsedAbsen) || parsedAbsen < 1 || parsedAbsen > 40) {
      setError('Nomor absen harus berupa angka antara 1 sampai 40.');
      return;
    }

    setError('');
    onStartExam({
      studentName: trimmedName,
      kelas,
      absen: parsedAbsen,
    });
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-4 sm:py-8">
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
            SMP Negeri 1 Wonosari · Tahun Pelajaran 2026/2027
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Remidial ASAS I Informatika Kelas VII
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Silakan isi identitas diri Anda dengan benar tanpa memerlukan akun email. Pastikan koneksi internet stabil agar nilai dan catatan guru tersimpan otomatis.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="pt-3 space-y-1">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
              <BookOpenCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>40 Soal Utuh</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              25 Pilihan Ganda, 10 PG Kompleks, dan 5 Benar/Salah.
            </p>
          </div>
          <div className="pt-3 space-y-1">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
              <Clock className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>KKM 80 · 90 Menit</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Bobot 2,5 poin per soal. Bisa diulang jika nilai belum tuntas.
            </p>
          </div>
          <div className="pt-3 space-y-1">
            <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>Proteksi Ujian</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Urutan opsi diacak otomatis serta layar terkunci bila berpindah tab.
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
      >
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Identitas Peserta Ujian
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Data ini akan langsung tercatat pada rekap nilai guru.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="student-name"
              className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
            >
              Nama Lengkap
            </label>
            <input
              id="student-name"
              type="text"
              required
              maxLength={80}
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="student-kelas"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Kelas
              </label>
              <select
                id="student-kelas"
                value={kelas}
                onChange={(e) => setKelas(e.target.value as KelasOption)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {KELAS_OPTIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="student-absen"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Nomor Absen
              </label>
              <input
                id="student-absen"
                type="number"
                required
                min={1}
                max={40}
                value={absen}
                onChange={(e) => setAbsen(e.target.value)}
                placeholder="1 - 40"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          <span>Mulai Ujian Remidial</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
