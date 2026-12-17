# Shape: 2026-12-17-create-src-features-export-expor

## Original Request
Create src/features/export/exportToPptx.ts that reads the validated deck from deckStore, maps each slide's blocks (TextBlock→textbox, ImageBlock→image, QuizBlock→shape group, CodeBlock→monospace textbox) to pptxgenjs slides, and triggers a .pptx download. Add an 'Export PPTX' button in src/components/editor/SlideCanvas.tsx toolbar that calls this function. Handle async image fetching via fetch+blob for ImageBlock src URLs.

## Clarified Goal
Create PPTX export feature with exportToPptx.ts that converts deck slides to pptxgenjs format and add Export PPTX button to SlideCanvas toolbar

## Constraints & Notes
pptxgenjs v4.0.1 is already in dependencies. ImageBlock src URLs need fetch+blob conversion for pptxgenjs. QuizBlock maps to shape group (rectangles/text). CodeBlock uses monospace font. Ensure async image handling doesn't block slide creation.
