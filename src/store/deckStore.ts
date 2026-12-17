import create from 'zustand';
import { Block, BlockType } from '../components/editor/blocks';

interface Slide {
  id: string;
  blocks: Block[];
}

interface DeckState {
  slides: Slide[];
  addSlide: (blocks: Block[]) => void;
  deleteSlide: (slideId: string) => void;
  reorderSlides: (startIndex: number, endIndex: number) => void;
  updateBlock: (slideId: string, blockId: string, updates: Partial<Block>) => void;
}

export const useDeckStore = create<DeckState>((set) => ({
  slides: [],
  addSlide: (blocks) => set((state) => ({
    slides: [...state.slides, { id: Date.now().toString(), blocks }],
  })),
  deleteSlide: (slideId) => set((state) => ({
    slides: state.slides.filter((s) => s.id !== slideId),
  })),
  reorderSlides: (startIndex, endIndex) => set((state) => ({
    const newSlides = [...state.slides];
    const [moved] = newSlides.splice(startIndex, 1);
    newSlides.splice(endIndex, 0, moved);
    slides: newSlides,
  })),
  updateBlock: (slideId, blockId, updates) => set((state) => ({
    const newSlides = state.slides.map((slide) =>
      slide.id === slideId
        ? { ...slide, blocks: slide.blocks.map((b) => b.id === blockId ? { ...b, ...updates } : b) }
        : slide
    );
    slides: newSlides,
  })),
}));