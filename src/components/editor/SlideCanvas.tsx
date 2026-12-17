import { useDropzone } from 'react-dropzone';
import { useDeckStore } from '../../store/deckStore';
import { Block, BlockType } from './blocks';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Slide } from '../../store/deckStore';

const DropZone = () => {
  const { accept, getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/json': ['.json'] },
    maxFiles: 1,
  });

  const handleDrop = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    const text = await file.text();
    try {
      const deck = JSON.parse(text);
      const validated = deckSchema.parse(deck);
      useDeckStore.getState().addSlide(validated.slides.flatMap((slide) => slide.blocks));
    } catch (e) {
      console.error('Invalid deck format', e);
    }
  };

  return (
    <div {...getRootProps()} className="border-2 dashed border-indigo-500 rounded-lg min-h-[200px] flex items-center justify-center cursor-pointer bg-indigo-50/50 transition-colors duration-200 [&.dragover]:bg-indigo-500 [&.dragover]:text-white":
      {isDragActive && <p>Release to import</p>}
      {!isDragActive && <p>Drag & drop a .json deck file</p>}
    >
      <input {...getInputProps()} />
    </div>
  );
};

const SlideCanvas = () => {
  const { slides, addSlide, deleteSlide, reorderSlides, updateBlock } = useDeckStore();

  const deckSchema = z.object({
    slides: z.array(z.object({
      id: z.string(),
      blocks: z.array(z.object({
        id: z.string(),
        type: z.enum(['text', 'image', 'quiz', 'code']),
        x: z.number(),
        y: z.number(),
        width: z.number(),
        height: z.number(),
        // type-specific fields
        content: z.string().optional(),
        src: z.string().optional(),
        alt: z.string().optional(),
        question: z.string().optional(),
        options: z.array(z.object({ id: z.string(), label: z.string(), isCorrect: z.boolean() })).optional(),
        language: z.string().optional(),
        code: z.string().optional(),
      })),
    })),
  });

  // Validate on mount / persist
  // (could hook into a save button or auto-save)

  const handleDrop = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    const text = await file.text();
    try {
      const deck = JSON.parse(text);
      const validated = deckSchema.parse(deck);
      // Replace entire deck
      useDeckStore.getState().addSlide(...validated.slides);
    } catch (e) {
      console.error('Invalid deck format', e);
    }
  };

  return (
    <div className="min-h-[400px] w-full bg-gray-50 p-4">
      <h2 className="mb-4 text-xl font-semibold">Slide Canvas</h2>
      <DropZone onDrop={handleDrop} />
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="border rounded-lg p-3 bg-white shadow-md resize-y handle-y"
            style={{ minHeight: '100px' }}
          >
            <div className="toolbar mb-2 flex items-center justify-between">
              <span className="text-sm text-gray-600">Slide {slide.id.slice(-4)}</span>
              <div className="toolbar flex items-center gap-2">
                <button
                  onClick={() => exportToPptx({ filename: `slide-${slide.id}.pptx` })}
                  className="text-blue-600 hover:text-blue-800 text-xs px-2 py-1 rounded"
                >
                  📊 Export PPTX
                </button>
                <button
                  onClick={() => exportToPdf({ filename: `slide-${slide.id}.pdf` })} 
                  className="text-green-600 hover:text-green-800 text-xs px-2 py-1 rounded"
                >
                  📄 Export PDF
                </button>
                <button
                  onClick={() => deleteSlide(slide.id)}
                  className="text-red-500 hover:text-red-800 text-xs"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="grid gap-2" style={{ minHeight: '150px' }}>
              {slide.blocks.map((block) => (
                <motion.div
                  key={block.id}
                  className="p-3 rounded border overflow-auto resize-y handle-y"
                  style={{ minHeight: 50, minWidth: 100 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="toolbar mb-1 flex items-center justify-between">
                    <span className="font-medium">{block.type}</span>
                    <button
                      onClick={() => updateBlock(slide.id, block.id, { x: block.x + 10, y: block.y + 10 })}
                      className="text-xs text-gray-400 hover:text-gray-600"
                    >
                      ⇧
                    </button>
                  </div>
                  {/* Block content placeholder - would render type-specific UI */}
                  <div className="min-h-[30px] bg-gray-200 rounded"></div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <AnimatePresence>
        {slides.length === 0 && (
          <motion.p className="text-gray-500" animate="fade" exit="fade">
            Drop a deck file to start
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SlideCanvas;