import { Block } from '../../types/deck';

export const McqCheckpoint = ({ block }: { block: Block }) => {
  const [revealed, setRevealed] = React.useState(false);
  
  return (
    <div className="space-y-3">
      <div className="rounded-lg border p-4 bg-white shadow-md" onClick={() => setRevealed(true)}>
        <h3 className="font-semibold text-lg mb-2">MCQ Checkpoint</h3>
        <p className="text-gray-600">{block.content || 'Click to reveal options'}</p>
      </div>
      
      {revealed && (
        <div className="space-y-2">
          {block.options?.map((opt) => (
            <div
              key={opt.id}
              className={
                `rounded-lg border p-3 cursor-pointer transition-colors duration-200 ${
                  opt.isCorrect ? 'bg-champagne-gold/20 text-champagne-gold' : 
                  opt.isCorrect === false && 'bg-sage-500/20 text-sage-300'
                }`}
              onClick={() => {
                // Toggle correctness state on click
                setRevealed(false);
              }}
            >
              <span className="font-medium">{opt.label}</span>
              {opt.isCorrect && (
                <span className="ml-2 text-xs text-champagne-gold">Correct!</span>
              )}
              {!opt.isCorrect && (
                <span className="ml-2 text-xs text-sage-400">Incorrect</span>
              )}
            </div>
          ))}
        </div>
      )}
      
      {revealed && (
        <div className="mt-3 p-3 rounded bg-champagne-gold/10 border-champagne-gold/20"]>
          <p className="text-sm text-champagne-gold">{block.explanation || 'No explanation provided'}</p>
        </div>
      )}
    </div>
  );
};