import React from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  IndentDecrease,
  IndentIncrease,
  Merge,
  WrapText,
} from 'lucide-react';
import { QuestionVisual } from '../types';

export const QuestionVisualBlock: React.FC<{ visual: QuestionVisual }> = ({ visual }) => {
  if (visual.kind === 'table') {
    return (
      <div className="my-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/70">
        {visual.title && (
          <div className="px-3.5 py-2 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/80">
            {visual.title}
          </div>
        )}
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
              {visual.headers.map((header, i) => (
                <th
                  key={i}
                  className="px-3.5 py-2.5 font-semibold border-b border-r last:border-r-0 border-slate-200 dark:border-slate-700 whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b last:border-b-0 border-slate-200 dark:border-slate-700/80"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className="px-3.5 py-2 border-r last:border-r-0 border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 tabular-nums"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (visual.kind === 'excel_grid') {
    return (
      <div className="my-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        {visual.activeCell && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700 text-xs font-mono">
            <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 font-semibold min-w-[40px] text-center">
              {visual.activeCell}
            </span>
            <span className="text-slate-400 dark:text-slate-500 font-serif italic px-1">fx</span>
            <span className="text-slate-700 dark:text-slate-200">{visual.formulaValue ?? ''}</span>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse font-sans">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 text-xs font-mono">
                <th className="w-10 py-1.5 border-b border-r border-slate-300 dark:border-slate-700 bg-slate-200/70 dark:bg-slate-800" />
                {visual.columns.map((col) => (
                  <th
                    key={col}
                    className="py-1.5 px-3 font-semibold text-center border-b border-r last:border-r-0 border-slate-300 dark:border-slate-700"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row) => (
                <tr key={row.rowNumber}>
                  <td className="py-1.5 px-2 text-center text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border-b border-r border-slate-300 dark:border-slate-700">
                    {row.rowNumber}
                  </td>
                  {row.cells.map((cell, colIdx) => {
                    const cellAddr = `${visual.columns[colIdx]}${row.rowNumber}`;
                    const isActive = visual.activeCell === cellAddr;
                    const isNumeric = /^\d+(\.\d+)?$/.test(cell.trim());
                    return (
                      <td
                        key={colIdx}
                        className={`py-1.5 px-3 border-b border-r last:border-r-0 border-slate-200 dark:border-slate-700/90 tabular-nums ${
                          row.headerRow
                            ? 'font-semibold bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100'
                            : 'text-slate-700 dark:text-slate-200'
                        } ${isNumeric ? 'text-right font-mono' : 'text-left'} ${
                          isActive
                            ? 'ring-2 ring-inset ring-emerald-600 dark:ring-emerald-400 font-semibold bg-emerald-50/60 dark:bg-emerald-950/40'
                            : ''
                        }`}
                      >
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="my-4 inline-block max-w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 p-3 select-none">
      <div className="flex flex-wrap items-stretch gap-3">
        <div className="flex flex-col justify-between gap-2 pr-3 border-r border-slate-300 dark:border-slate-700">
          <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <span className="p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <AlignLeft className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <AlignCenter className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <AlignRight className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <span className="p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <AlignJustify className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <IndentDecrease className="w-3.5 h-3.5" />
            </span>
            <span className="p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <IndentIncrease className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 text-xs text-slate-800 dark:text-slate-100">
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <WrapText className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
            <span className="font-medium whitespace-nowrap">Wrap Text</span>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-sky-50 dark:bg-sky-950/60 border border-sky-400 dark:border-sky-600">
            <Merge className="w-4 h-4 text-sky-700 dark:text-sky-300 shrink-0" />
            <span className="font-semibold whitespace-nowrap">Merge &amp; Center</span>
          </div>
        </div>
      </div>
      <div className="mt-2 pt-1.5 border-t border-slate-200 dark:border-slate-700 text-center text-[11px] font-medium text-slate-500 dark:text-slate-400">
        Alignment
      </div>
    </div>
  );
};
