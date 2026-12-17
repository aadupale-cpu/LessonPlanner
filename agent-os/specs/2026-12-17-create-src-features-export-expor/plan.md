# Spec Plan: 2026-12-17-create-src-features-export-expor

## Goal
Create PPTX export feature with exportToPptx.ts that converts deck slides to pptxgenjs format and add Export PPTX button to SlideCanvas toolbar

## Target Files
- `src/features/export/exportToPptx.ts`
- `src/components/editor/SlideCanvas.tsx`

## Execution Checklist (For Baiken)
- [ ] 1. Step 1: Examine src/types/deck.ts and src/store/deckStore.ts to understand block types and deck structure
- [ ] 2. Step 2: Create src/features/export/exportToPptx.ts with exportToPptx function using pptxgenjs
- [ ] 3. Step 3: Add Export PPTX button to SlideCanvas.tsx toolbar with onClick handler calling exportToPptx

## Verification Gate (For Yuzuriha)
- Command: `cd /home/user/LessonPlanner && npm run build 2>&1 | head -50`
