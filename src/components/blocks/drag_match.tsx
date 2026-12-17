import { Block } from '../../types/deck';

export const DragMatch = ({ block }: { block: Block }) => {
  const [pairs, setPairs] = React.useState(block.content || []);
  const [dragging, setDragging] = React.useState<string | null>(null);
  
  const handleDragStart = (id: string) => { setDragging(id); };
  const handleDragEnd = () => { setDragging(null); };
  
  return (
    <div className="space-y-4" onDrop={e => e.preventDefault()} onDragOver={e => e.preventDefault()}>
      {pairs.map((pair, idx) => (
        <div
          key={pair.id}
          className={
            `flex items-center gap-3 p-3 rounded border ${
              dragging === pair.id ? 'bg-champagne-gold/20' : 'bg-white'
            } border-2 border-champagne-gold/30 cursor-pointer transition-colors`}
          onDragStart={() => handleDragStart(pair.id)}
          onDragEnd={handleDragEnd}
        >
          <span className="font-medium text-lg">{pair.label}</span>
          <div className="flex-1 h-12 w-12 rounded bg-champagne-gold/10 p-2 text-champagne-gold">{pair.value}</div>
        </div>
      ))}
    </div>
  );
};