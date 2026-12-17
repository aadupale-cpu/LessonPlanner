import React from 'react';

interface TextBlockProps {
  block: { id: string; type: string; content: string };
  onUpdate: (id: string, content: string) => void;
  onDelete: (id: string) => void;
}

export const TextBlock = ({ block, onUpdate, onDelete }: TextBlockProps) => {
  return (
    <div
      className="glass-card p-4 min-w-[200px] max-w-md break-words"
      style={{ background: 'var(--dawn-sky-50)' }}
      onMouseDown={(e) => e.preventDefault()}
    >
      <h3 className="text-sm font-medium text-{dawn-gold-800} mb-3">{block.type}</h3>
      <textarea
        className="w-full p-2 border border-{dawn-sky-200} rounded bg-white resize-y"
        value={block.content}
        onChange={(e) => onUpdate(block.id, e.target.value)}
        rows={3}
      />
      <div className="flex gap-2 mt-3 text-xs text-{dawn-sky-400}">
        <button
          onClick={() => onDelete(block.id)}
          className="flex-1 py-1 bg-{dawn-gold-100} text-{dawn-gold-800} rounded hover:bg-{dawn-gold-200}"
        >Delete</button>
      </div>
    </div>
  );
};