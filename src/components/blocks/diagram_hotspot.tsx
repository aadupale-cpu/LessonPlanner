import { Block } from '../../types/deck';

export const DiagramHotspot = ({ block }: { block: Block }) => {
  const [activePin, setActivePin] = React.useState<number | null>(null);
  
  return (
    <div className="relative" style={{ width: '100%', height: '400px' }}>
      {block.diagramSrc && (
        <img
          src={block.diagramSrc}
          alt={block.diagramAlt || 'Diagram'}
          className="w-full h-full rounded-lg object-cover"
        />
      )}
      {block.hotspots?.map((pin) => (
        <div
          key={pin.id}
          className={
            `absolute left-${pin.xPercent}% top-${pin.yPercent}% transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne-gold/20 border-2 border-champagne-gold/30 w-10 h-10 flex items-center justify-center cursor-pointer transition-all duration-200 $:
              activePin === pin.id ? 'scale-125' : ''`}
          onClick={() => setActivePin(pin.id)}
        >
          <span className="text-xs text-champagne-gold font-medium">{pin.number}</span>
        </div>
      ))}
      {activePin && (
        <div className="absolute -right-2 -bottom-2 w-64 p-4 rounded-lg bg-white shadow-lg border border-champagne-gold/20 z-10">
          <div className="text-sm font-medium text-champagne-gold mb-2">Pin {activePin}</div>
          <p className="text-xs text-gray-600">{block.hotspots?.find((p) => p.id === activePin)?.definition || ''}</p>
        </div>
      )}
    </div>
  );
};