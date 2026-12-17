import React from 'react';
import type { QuizBlock } from '../../types/deck';

export const QuizBlock = ({ block, onUpdate, onDelete }: {
  block: QuizBlock;
  onUpdate: (id: string, updates: Partial<QuizBlock>) => void;
  onDelete: (id: string) => void;
}) => {
  const [showAnswer, setShowAnswer] = React.useState<number | undefined>(undefined);
  return (
    <div
      className="glass-card p-4 min-w-[200px] max-w-md"
      style={{ background: 'var(--dawn-sky-50)' }}
      onMouseDown={(e) => e.preventDefault()}
    >
      <h3 className="text-sm font-medium text-{dawn-gold-800} mb-3">{block.type}</h3>
      <div className="space-y-2">
        <textarea
          className="w-full p-2 border border-{dawn-sky-200} rounded bg-white resize-y"
          value={block.question}
          onChange={(e) => onUpdate(block.id, { question: e.target.value })}
          rows={3}
        />
        <div className="space-y-1">
          {block.options.map((opt: string, i: number) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="radio"
                id={`opt-${i}`}
                name="quiz-answer"
                value={i.toString()}
                checked={showAnswer === i}
                onChange={() => setShowAnswer(i)}
                className="w-4 h-4 rounded border-{dawn-sky-200}"
              />
              <label htmlFor={`opt-${i}`} className="text-sm flex-1 text-{dawn-sky-700}">{opt}</label>
            </div>
          ))}
        </div>
        {showAnswer !== undefined && (
          <div className="mt-2 p-2 rounded bg-{showAnswer === block.answer ? 'var(--dawn-gold-100)' : 'var(--dawn-sky-100)' }">
            <p className="text-xs font-medium text-{dawn-gold-800}">
              {showAnswer === block.answer ? 'Correct!' : 'Wrong'}
            </p>
          </div>
        )}
      </div>
      <div className="flex gap-2 mt-3 text-xs text-{dawn-sky-400}">
        <button
          onClick={() => onDelete(block.id)}
          className="flex-1 py-1 bg-{dawn-gold-100} text-{dawn-gold-800} rounded hover:bg-{dawn-gold-200}"
        >Delete</button>
      </div>
    </div>
  );
};