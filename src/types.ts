export const KELAS_OPTIONS = [
  'VII A',
  'VII B',
  'VII C',
  'VII D',
  'VII E',
  'VII F',
  'VII G',
] as const;

export type KelasOption = (typeof KELAS_OPTIONS)[number];

export type QuestionType = 'pg' | 'pgk' | 'bs';

export interface OptionItem {
  id: string;
  text: string;
}

export interface StatementItem {
  id: string;
  text: string;
  correct: boolean;
}

export type QuestionVisual =
  | {
      kind: 'table';
      title?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      kind: 'excel_grid';
      activeCell?: string;
      formulaValue?: string;
      columns: string[];
      rows: {
        rowNumber: number;
        cells: string[];
        headerRow?: boolean;
      }[];
    }
  | {
      kind: 'excel_alignment_ribbon';
    };

export interface BaseQuestion {
  number: number;
  type: QuestionType;
  prompt: string;
  subPrompt?: string;
  visual?: QuestionVisual;
}

export interface PGQuestion extends BaseQuestion {
  type: 'pg';
  options: OptionItem[];
  correctOptionId: string;
}

export interface PGKQuestion extends BaseQuestion {
  type: 'pgk';
  options: OptionItem[];
  correctOptionIds: string[];
}

export interface BSQuestion extends BaseQuestion {
  type: 'bs';
  statements: StatementItem[];
}

export type ExamQuestion = PGQuestion | PGKQuestion | BSQuestion;

export interface StudentIdentity {
  studentName: string;
  kelas: KelasOption;
  absen: number;
}

export type StudentAnswerValue =
  | string // PG selected option id
  | string[] // PGK selected option ids
  | Record<string, boolean>; // BS statement id -> true (Benar) | false (Salah)

export type ExamAnswers = Record<number, StudentAnswerValue>;

export interface ExamResultRecord {
  id: string;
  studentName: string;
  kelas: KelasOption;
  absen: number;
  deviceId: string;
  score: number;
  correctCount: number;
  pgCorrect: number;
  pgkCorrect: number;
  bsCorrect: number;
  totalQuestions: number;
  passed: boolean;
  durationSeconds: number;
  violationCount: number;
  teacherNote: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AppBannerNotification {
  id: string;
  title: string;
  message: string;
  variant: 'success' | 'warning' | 'info';
  timestamp: number;
}
