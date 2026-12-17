# Shape: 2026-12-17-create-src-features-export-expor

## Original Request
Create src/features/export/exportToPdf.ts using @react-pdf/renderer that reads deckStore, maps each slide's blocks (TextBlock→Text, ImageBlock→Image, QuizBlock→styled View, CodeBlock→monospace Text) to PDF pages with A4/Letter sizing, adds page numbers and deck title header, and triggers .pdf download. Add 'Export PDF' button next to 'Export PPTX' in SlideCanvas.tsx toolbar calling this function.

## Clarified Goal
Create PDF export feature using @react-pdf/renderer with deckStore integration, block-to-PDF mapping, page numbering, and toolbar button

## Constraints & Notes
Need to install @react-pdf/renderer first. Block types from deckSchema: TextBlock, ImageBlock, QuizBlock, CodeBlock. Use deckStore.getState() to access current deck. A4 size: 595.28 x 841.89 pt. Letter: 612 x 792 pt. Page numbers at bottom center. Deck title in header on each page.
