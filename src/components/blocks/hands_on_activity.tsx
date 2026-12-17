import { Block } from '../../types/deck';

export const HandsOnActivity = ({ block }: { block: Block }) => {
  const [expandedSteps, setExpandedSteps] = React.useState(new Set<number>());
  
  return (
    <div className="space-y-4 max-w-lg">
      <div className="rounded-lg border p-4 bg-white shadow-md">
        <h3 className="font-semibold text-lg mb-2">{block.title || 'Hands-On Activity'}</h3>
        <p className="text-gray-600 text-sm mb-4">{block.description || ''}</p>
        
        {/* Duration badge */}
        {block.duration && (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-champagne-gold/10 text-champagne-gold">
            {block.duration} min
          </span>
        )}
        
        {/* Materials checklist */}
        <div className="space-y-2">
          {block.materials?.map((mat, idx) => (
            <div key={mat.id} className="flex items-start gap-2">
              <input
                type="checkbox"
                id={"mat-" + idx}
                className="w-4 h-4 rounded border-gray-500 focus:ring-champagne-gold focus:ring-2"}
                defaultChecked={mat.isExisting}
              />
              <label htmlFor={"mat-" + idx} className="flex-1 text-gray-600">{mat.name}</label>
              {mat.isExisting && (
                <span className="text-xs text-sage-400 ml-2">Existing item</span>
              )}
            </div>
          ))}
        </div>
        
        {/* Numbered steps */}
        {block.steps?.map((step, idx) => (
          <div
            key={step.id}
            className={
              `p-3 rounded bg-champagne-gold/5 border border-champagne-gold/20 cursor-pointer transition-colors duration-200 $:
                expandedSteps.has(idx) ? 'space-y-2' : ''`}
            onClick={() => setExpandedSteps((prev) => prev.has(idx) ? new Set(prev.delete(idx)) : [...prev, idx])}
          >
            <div className="flex items-start gap-2">
              <span className="w-8 text-center font-medium text-champagne-gold">{idx + 1}</span>
              <span className="flex-1 text-gray-600">{step.title}</span>
            </div>
            {expandedSteps.has(idx) && (
              <p className="mt-1 text-xs text-gray-500">{step.description}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};