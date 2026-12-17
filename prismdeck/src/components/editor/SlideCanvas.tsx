import React, { useRef, useState } from 'react';
import { motion, DragDropContext, Droppable } from 'framer-motion';
import { useDeckStore } from '../../store/deckStore';
import { Block, BlockType } from '../../types/deck';
import { TextBlock, ImageBlock, QuizBlock, CodeBlock } from '../../components/editor/blocks';

interface SlideCanvasProps {
  slideId: string;
  blocks: Block[];
  onBlockUpdate: (deckId: string, slideId: string, blockId: string, updates: Partial<Block>) => void;
  onBlockDelete: (deckId: string, slideId: string, blockId: string) => void;
  onBlockAdd: (deckId: string, slideId: string, block: Omit<Block, 'id'>) => void;
  ageBand: AgeBand;
}

const SlideCanvas: React.FC<SlideCanvasProps> = ({ slideId, blocks, onBlockUpdate, onBlockDelete, onBlockAdd, ageBand }) => {
  const [hoveredBlock, setHoveredBlock] = useState<string | null>(null);
  const [dropZone, setDropZone] = useState<'title_hook' | 'visual_explainer' | 'cheat_sheet_summary' | null>(null);
  
  const handleBlockUpdate = (id: string, updates: Partial<Block>) => {
    onBlockUpdate(ageBand, slideId, id, updates);
  };
  
  const handleBlockDelete = (id: string) => {
    onBlockDelete(ageBand, slideId, id);
  };
  
  const handleBlockAdd = (block: Omit<Block, 'id'>) => {
    onBlockAdd(ageBand, slideId, block);
  };
  
  return (
    <div className="relative w-full h-[600px] min-h-[300px] overflow-auto" style={{ background: 'var(--dawn-sky-50)' }}>
      {/* Drop zone preview */}
      {dropZone && (
        <div
          className="absolute inset-1/2 flex items-center justify-center text-{dawn-sky-400} text-sm animate-fade-in"
          style={{ opacity: 0.5 }}
        >
          Drop {dropZone.replace('_', ' ')}
        </div>
      )}
      
      {/* Blocks */}
      {blocks.map((block) => (
        <motion.div
          key={block.id}
          className="glass-card p-3 mb-3 resize-handle cursor-grab"
          style={{ background: 'var(--dawn-sky-50)' }}
          whileHover={{ opacity: 0.8 }}
          drag="handle"
          dragConstraints={{ parent: true }}
          onDragStart={() => setHoveredBlock(block.id)}
          onDragEnd={() => setHoveredBlock(null)}
        >
          {block.type === 'title_hook' && <TextBlock block={block} onUpdate={handleBlockUpdate} onDelete={handleBlockDelete} />}
          {block.type === 'visual_explainer' && <ImageBlock block={block} onUpdate={handleBlockUpdate} onDelete={handleBlockDelete} />}
          {block.type === 'quiz' && <QuizBlock block={block} onUpdate={handleBlockUpdate} onDelete={handleBlockDelete} />}
          {block.type === 'code' && <CodeBlock block={block} onUpdate={handleBlockUpdate} onDelete={handleBlockDelete} />}
          <div className="absolute top-2 right-2 flex gap-1 text-xs text-{dawn-sky-400}">
            <button onClick={(e) => { e.stopPropagation(); handleBlockDelete(block.id); }} className="py-1 px-2 bg-{dawn-gold-100} text-{dawn-gold-800} rounded hover:bg-{dawn-gold-200}">Delete</button>
          </div>
        </motion.div>
      ))}
      
      {/* Floating toolbar when dragging */}
      {hoveredBlock && (
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-card p-2 rounded text-{dawn-sky-400} text-sm shadow-lg"
          style={{ background: 'rgba(255,255,255,0.8)' }}
        >
          <button onClick={() => setDropZone('title_hook')} className="mr-2">T</button>
          <button onClick={() => setDropZone('visual_explainer')} className="mr-2">I</button>
          <button onClick={() => setDropZone('cheat_sheet_summary')} className="mr-2">S</button>
          <button onClick={() => setDropZone(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default SlideCanvas;