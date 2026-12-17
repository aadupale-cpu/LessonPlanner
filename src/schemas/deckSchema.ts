import { z } from 'zod';

export const AgeBandSchema = z.union([z.literal('early_years'), z.literal('primary'), z.literal('secondary'), z.literal('adult')]);

export const SlideBlockTypeSchema = z.union([
  z.literal('title_hook'),
  z.literal('visual_explainer'),
  z.literal('mcq_checkpoint'),
  z.literal('drag_match'),
  z.literal('diagram_hotspot'),
  z.literal('hands_on_activity'),
  z.literal('cheat_sheet_summary'),
]);

export const SpeakerNotesSchema = z.object({
  talkingPoints: z.array(z.string()),
  estimatedMinutes: z.number(),
  simplerFallback: z.string(),
  classroomPrompt: z.string(),
});

export const InteractivePayloadSchema = z.object({
  question: z.string().optional(),
  options: z.array(z.object({ id: z.string(), label: z.string(), isCorrect: z.boolean(), explanation: z.string() })).optional(),
  pairs: z.array(z.object({ left: z.string(), right: z.string() })).optional(),
  hotspots: z.array(z.object({ xPercent: z.number(), yPercent: z.number(), label: z.string(), detail: z.string() })).optional(),
  materialsNeeded: z.array(z.string()).optional(),
  activitySteps: z.array(z.string()).optional(),
});

export const SlideSchema = z.object({
  id: z.string(),
  order: z.number(),
  blockType: SlideBlockTypeSchema,
  title: z.string(),
  bullets: z.array(z.string()),
  visualPrompt: z.string().optional(),
  svgMarkup: z.string().optional(),
  interactive: InteractivePayloadSchema.optional(),
  speakerNotes: SpeakerNotesSchema,
});

export const DeckSchema = z.object({
  id: z.string(),
  title: z.string(),
  subject: z.union([z.literal('english'), z.literal('science'), z.literal('math'), z.literal('steam'), z.literal('general')]),
  ageBand: AgeBandSchema,
  curriculumTag: z.string().optional(),
  durationMinutes: z.number(),
  createdAt: z.string(),
  updatedAt: z.string(),
  slides: z.array(SlideSchema),
});

export type DeckInput = z.infer<typeof DeckSchema>;
