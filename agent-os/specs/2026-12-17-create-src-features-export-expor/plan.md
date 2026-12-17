# Spec Plan: 2026-12-17-create-src-features-export-expor

## Goal
Create PDF export feature using @react-pdf/renderer with deckStore integration, block-to-PDF mapping, page numbering, and toolbar button

## Target Files
- `src/features/export/exportToPdf.ts`
- `src/components/editor/SlideCanvas.tsx`

## Execution Checklist (For Baiken)
- [ ] 1. Step 1: Install @react-pdf/renderer dependency
- [ ] 2. Step 2: Create src/features/export/exportToPdf.ts with PDF document generation, block mapping, and download logic
- [ ] 3. Step 3: Modify src/components/editor/SlideCanvas.tsx to import exportToPdf and add Export PDF button in toolbar

## Verification Gate (For Yuzuriha)
- Command: `cd prismdeck && npm ls @react-pdf/renderer && grep -n 'exportToPdf' src/components/editor/SlideCanvas.tsx && grep -n 'Export PDF' src/components/editor/SlideCanvas.tsx`
