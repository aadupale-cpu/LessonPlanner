import React from 'react';
import type { ImageBlock } from '../../types/deck';

export const ImageBlock = ({ block, onUpdate, onDelete }: {
  block: ImageBlock;
  onUpdate: (id: string, updates: Partial<ImageBlock>) => void;
  onDelete: (id: string) => void;
}) => {
  return (
    <div
      className="glass-card p-4 min-w-[200px] max-w-md text-center"
      style={{ background: 'var(--dawn-sky-50)' }}
      onMouseDown={(e) => e.preventDefault()}
    >
      <h3 className="text-sm font-medium text-{dawn-gold-800} mb-4">{block.type}</h3>
      <div className="border-2 border-{dawn-sky-200} rounded h-48 w-full flex items-center justify-center mb-3" style={{ background: 'var(--dawn-sky-100)' }}>
        <svg
          className="w-8 h-8 text-{dawn-gold-600}"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <p className="text-xs text-{dawn-sky-400} hidden">Drop image here</p>
      </div>
      <p className="text-caption text-{dawn-sky-400}">{block.alt || 'Describe this visual'}</p>
      <div className="flex gap-2 mt-3 text-xs text-{dawn-sky-400}">
        <button
          onClick={() => onDelete(block.id)}
          className="flex-1 py-1 bg-{dawn-gold-100} text-{dawn-gold-800} rounded hover:bg-{dawn-gold-200}"
        >Delete</button>
      </div>
    </div>
  );
};