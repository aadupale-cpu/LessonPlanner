# Spec Plan: 2026-12-17-read-agents-md-and-extend-the-mi

## Goal
Read `AGENTS.md` and extend the Milestone 1 codebase with Milestone 2:

1. Build the remaining 4 interactive slide block renderers in `src/components/blocks/`:
   - `mcq_checkpoint`: clickable option cards with reveal toggle, Champagne Gold/sage correctness states, and animated explanation callout.
   - `drag_match`: works via both drag-and-drop and tap-to-pair (for touch/mouse) with reset and check buttons.
   - `diagram_hotspot`: renders clickable numbered pins at `xPercent` and `yPercent` over an SVG diagram; clicking a pin opens a floating glass definition card.
   - `hands_on_activity`: structured classroom card with duration badge, materials checklist (supports zero-prep or existing classroom items), and numbered step cards.
2. Add sample slides for all 4 new block types to the preloaded fixture decks and expose fields for them in the right inspector panel.
3. Build `src/components/presenter/PresenterView.tsx`:
   - Clean fullscreen classroom projection mode with Left/Right arrow navigation and smooth Framer Motion slide transitions.
   - Collapsible bottom-right Gamification HUD containing:
     a) Countdown timer (preset 1m, 3m, 5m + custom)
     b) Team Scoreboard (2 to 4 editable teams with +1/-1 buttons)
     c) Random Student Picker (editable name list with animated spin)

Acceptance Criteria:
- All 7 block types render and behave interactively in both preview and fullscreen PresenterView.
- Gamification HUD collapses cleanly without obstructing slide clicks.
- `npm run build` passes with zero errors.

## Target Files
- (Identify exact target file from repo tree)

## Execution Checklist (For Baiken)
- [ ] 1. Inspect relevant files for: Read `AGENTS.md` and extend the Milestone 1 codebase with Milestone 2:

1. Build the remaining 4 interactive slide block renderers in `src/components/blocks/`:
   - `mcq_checkpoint`: clickable option cards with reveal toggle, Champagne Gold/sage correctness states, and animated explanation callout.
   - `drag_match`: works via both drag-and-drop and tap-to-pair (for touch/mouse) with reset and check buttons.
   - `diagram_hotspot`: renders clickable numbered pins at `xPercent` and `yPercent` over an SVG diagram; clicking a pin opens a floating glass definition card.
   - `hands_on_activity`: structured classroom card with duration badge, materials checklist (supports zero-prep or existing classroom items), and numbered step cards.
2. Add sample slides for all 4 new block types to the preloaded fixture decks and expose fields for them in the right inspector panel.
3. Build `src/components/presenter/PresenterView.tsx`:
   - Clean fullscreen classroom projection mode with Left/Right arrow navigation and smooth Framer Motion slide transitions.
   - Collapsible bottom-right Gamification HUD containing:
     a) Countdown timer (preset 1m, 3m, 5m + custom)
     b) Team Scoreboard (2 to 4 editable teams with +1/-1 buttons)
     c) Random Student Picker (editable name list with animated spin)

Acceptance Criteria:
- All 7 block types render and behave interactively in both preview and fullscreen PresenterView.
- Gamification HUD collapses cleanly without obstructing slide clicks.
- `npm run build` passes with zero errors.
- [ ] 2. Implement the requested changes cleanly
- [ ] 3. Verify changes with syntax/build check

## Verification Gate (For Yuzuriha)
- Command: `auto-detect syntax/build gate`

## Active Standards
- standards/accessibility.md
- standards/components.md
- standards/typescript.md
