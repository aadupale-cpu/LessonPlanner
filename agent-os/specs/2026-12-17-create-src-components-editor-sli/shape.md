# Shape: 2026-12-17-create-src-components-editor-sli

## Original Request
Create src/components/editor/SlideCanvas.tsx with a Framer Motion powered drop zone accepting Block components. Define Block types (TextBlock, ImageBlock, QuizBlock, CodeBlock) in src/components/editor/blocks/. Wire a Zustand store (src/store/deckStore.ts) holding slides[] with addSlide, deleteSlide, reorderSlides, updateBlock actions. Each block renders with resize handles and a floating toolbar. Validate the full deck JSON via Zod schema in src/schemas/deck.ts before persisting.

## Clarified Goal
Create src/components/editor/SlideCanvas.tsx with a Framer Motion powered drop zone accepting Block components. Define Block types (TextBlock, ImageBlock, QuizBlock, CodeBlock) in src/components/editor/blocks/. Wire a Zustand store (src/store/deckStore.ts) holding slides[] with addSlide, deleteSlide, reorderSlides, updateBlock actions. Each block renders with resize handles and a floating toolbar. Validate the full deck JSON via Zod schema in src/schemas/deck.ts before persisting.

## Constraints & Notes
Preserve existing project style and avoid unrelated edits.
