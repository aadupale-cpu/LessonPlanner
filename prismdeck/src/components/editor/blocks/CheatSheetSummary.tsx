import React from 'react';
import type { CheatSheetSummary } from '../../types/deck';

export const CheatSheetSummary = ({ block }: {
  block: CheatSheetSummary;
}) => {
  return (
    <div
      className="glass-card p-4 min-w-[200px] max-w-md grid grid-cols-2 gap-2"
      style={{ background: 'var(--dawn-sky-50)' }}
      onMouseDown={(e) => e.preventDefault()}
    >
      <h3 className="text-sm font-medium text-{dawn-gold-800} mb-3 grid-column: 1 / -1">{block.type}</h3>
      <div className="space-y-1">{block.content?.split('\n').map((line: string, i: number) => (
        <div key={i} className="text-xs text-{dawn-sky-700} line-clamp-1">{line}</div>
      ))}</div>
      <div className="flex gap-2 mt-3 text-xs text-{dawn-sky-400}">
        <button
          onClick={() => block.onDelete(block.id)}
          className="flex-1 py-1 bg-{dawn-gold-100} text-{dawn-gold-800} rounded hover:bg-{dawn-gold-200}"
        >Delete</button>
      </div>
    </div>
  );
};