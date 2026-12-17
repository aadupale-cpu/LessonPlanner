import create from 'zustand/vanilla';

interface DeckState {
  decks: any[];
  activeDeckId: string | null;
  activeSlideId: string | null;
  
  addDeck: (deck: any) => void;
  setActiveDeck: (id: string) => void;
  deleteDeck: (id: string) => void;
  validateDeck: (deck: any) => boolean;
}

const useDeckStore = create<DeckState>((set) => ({
  decks: [],
  activeDeckId: null,
  activeSlideId: null,
  
  addDeck: (deck) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newDeck = { id: Math.random().toString(36).substr(2, 9), title: deck.title || 'New Deck' };
    set({ decks: [...state.decks, newDeck] });
  },
  
  setActiveDeck: (id) => set({ activeDeckId: id, activeSlideId: null }),
  
  deleteDeck: (id) => {
    set({ decks: state.decks.filter(d => d.id !== id), activeDeckId: state.activeDeckId === id ? null : state.activeDeckId });
  },
  
  validateDeck: (deck) => {
    return deck && deck.title;
  }
}));

export default useDeckStore;