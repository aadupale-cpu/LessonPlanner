import React from 'react';
import './styles/dawn-prism.css';
import { useDeckStore } from './store/deckStore';
import SlideCanvas from './components/editor/SlideCanvas';

function App() {
  const {
    decks,
    activeDeckId,
    activeSlideId,
    addDeck,
    setActiveDeck,
    addSlide,
    setActiveSlide,
    deleteDeck,
    deleteSlide,
    reorderSlides,
    updateBlock,
    addBlock,
    validateDeck
  } = useDeckStore();

  // Sample decks preloaded
  React.useEffect(() => {
    const deckAId = addDeck({ title: 'Early Years STEAM', ageBand: 'early_years' });
    addSlide(deckAId!, { title: 'Sink or Float' });
    const deckBId = addDeck({ title: 'Secondary Biology', ageBand: 'secondary' });
    addSlide(deckBId!, { title: 'Cell Membrane Transport' });
  }, []);

  if (!activeDeckId || !activeSlideId) {
    return (
      <div className="min-h-screen bg-{dawn-sky-50} flex flex-col">
        <header className="p-4 text-{dawn-gold-800} border-b border-{dawn-sky-200}">
          <h1 className="text-2xl font-bold">LessonPlanner</h1>
        </header>
        <main className="flex-1 p-6 flex gap-6 overflow-auto">
          <p className="text-{dawn-sky-600}">Select a deck from the sidebar to begin</p>
        </main>
      </div>
    );
  }

  const activeDeck = decks.find(d => d.id === activeDeckId);
  const activeSlide = activeDeck?.slides.find(s => s.id === activeSlideId);

  return (
    <div className="min-h-screen bg-{dawn-sky-50} flex flex-col">
      <header className="p-4 text-{dawn-gold-800} border-b border-{dawn-sky-200}">
        <h1 className="text-2xl font-bold">LessonPlanner</h1>
      </header>
      <main className="flex-1 p-6 flex gap-6 overflow-auto">
        {/* Left rail: slide thumbnails */}
        <aside className="w-64 shrink-0 bg-{dawn-sky-100} border-right border-{dawn-sky-200} flex flex-col gap-2">{activeDeck?.slides.map((slide) => (
          <div
            key={slide.id}
            className={activeSlideId === slide.id ? 'p-2 bg-{dawn-gold-100} rounded' : 'p-2 rounded hover:bg-{dawn-gold-50} transition-colors'}
            onClick={() => setActiveSlide(slide.id)}
          >
            <h4 className="text-sm text-{dawn-gold-800}">{slide.title}</h4>
            <p className="text-xs text-{dawn-sky-400}">{slide.blocks.length} blocks</p>
          </div>
        ))}</aside>
        {/* Center stage: live slide renderer */}
        <div className="flex-1 min-w-0" style={{ background: 'var(--dawn-sky-50)' }}>
          <SlideCanvas
            slideId={activeSlideId!}
            blocks={activeSlide?.blocks || []}
            onBlockUpdate={(deckId, slideId, blockId, updates) => updateBlock(deckId, slideId, blockId, updates)}
            onBlockDelete={(deckId, slideId, blockId) => deleteBlock(deckId, slideId, blockId)}
            onBlockAdd={(deckId, slideId, block) => addBlock(deckId, slideId, block)}
            ageBand={activeDeck?.ageBand || 'early_years'}
          />
        </div>
        {/* Right inspector: form editor */}
        <aside className="w-80 shrink-0 bg-{dawn-sky-100} border-left border-{dawn-sky-200} flex flex-col gap-4">{activeSlide?.blocks.map((block) => (
          <div key={block.id} className="glass-card p-4" style={{ background: 'var(--dawn-sky-50)' }}>
            <h4 className="text-sm font-medium text-{dawn-gold-800} mb-3">{block.type}</h4>
            <div className="space-y-2">
              <textarea
                className="w-full p-2 border border-{dawn-sky-200} rounded bg-white resize-y text-sm"
                value={block.content || ''}
                onChange={(e) => updateBlock(activeDeckId!, activeSlideId!, block.id, { content: e.target.value })}
                rows={3}
              />
            </div>
            <div className="flex gap-2 text-xs text-{dawn-sky-400}">
              <button
                onClick={() => deleteBlock(activeDeckId!, activeSlideId!, block.id)}
                className="flex-1 py-1 bg-{dawn-gold-100} text-{dawn-gold-800} rounded hover:bg-{dawn-gold-200}"
              >Delete</button>
            </div>
          </div>
        ))}</aside>
      </main>
    </div>
  );
}

export default App;