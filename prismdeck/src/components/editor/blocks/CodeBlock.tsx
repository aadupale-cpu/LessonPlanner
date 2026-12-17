import React from 'react';
import { CodeBlock as BlockType } from '../types/deck';

export const CodeBlock = ({ block, onUpdate, onDelete }: {
  block: BlockType;
  onUpdate: (id: string, updates: Partial<BlockType>) => void;
  onDelete: (id: string) => void;
}) => {
  return (
    <div
      className="glass-card p-4 min-w-[200px] max-w-md"
      style={{ background: 'var(--dawn-sky-50)' }}
      onMouseDown={(e) => e.preventDefault()}
    >
      <h3 className="text-sm font-medium text-{dawn-gold-800} mb-3">{block.type}</h3>
      <pre className="w-full p-3 border border-{dawn-sky-200} rounded bg-{dawn-sky-100} text-xs overflow-x-auto"><code className="text-{dawn-sky-700}">{block.content}</code></pre>
      <div className="flex gap-2 mt-3 text-xs text-{dawn-sky-400}">
        <button
          onClick={() => onDelete(block.id)}
          className="flex-1 py-1 bg-{dawn-gold-100} text-{dawn-gold-800} rounded hover:bg-{dawn-gold-200}"
        >Delete</button>
      </div>
    </div>
  );
};