# Spec Plan: 2026-12-17-create-src-components-editor-sli

## Goal
Create src/components/editor/SlideCanvas.tsx with a Framer Motion powered drop zone accepting Block components. Define Block types (TextBlock, ImageBlock, QuizBlock, CodeBlock) in src/components/editor/blocks/. Wire a Zustand store (src/store/deckStore.ts) holding slides[] with addSlide, deleteSlide, reorderSlides, updateBlock actions. Each block renders with resize handles and a floating toolbar. Validate the full deck JSON via Zod schema in src/schemas/deck.ts before persisting.

## Target Files
- (Identify exact target file from repo tree)

## Execution Checklist (For Baiken)
- [ ] 1. Inspect relevant files for: Create src/components/editor/SlideCanvas.tsx with a Framer Motion powered drop zone accepting Block components. Define Block types (TextBlock, ImageBlock, QuizBlock, CodeBlock) in src/components/editor/blocks/. Wire a Zustand store (src/store/deckStore.ts) holding slides[] with addSlide, deleteSlide, reorderSlides, updateBlock actions. Each block renders with resize handles and a floating toolbar. Validate the full deck JSON via Zod schema in src/schemas/deck.ts before persisting.
- [ ] 2. Implement the requested changes cleanly
- [ ] 3. Verify changes with syntax/build check

## Verification Gate (For Yuzuriha)
- Command: `auto-detect syntax/build gate`
