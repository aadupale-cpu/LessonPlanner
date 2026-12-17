import { z } from 'zod';

export const BlockSchema = z.object({
  id: z.string(),
  type: z.enum(['title_hook', 'visual_explainer', 'cheat_sheet_summary']),
  content: z.string(),
  x: z.number().optional(),
  y: z.number().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
});

export const TextBlockSchema = BlockSchema.extend({
  type: z.union([z.literal('title_hook'), z.literal('cheat_sheet_summary')]),
  text: z.string(),
});

export const ImageBlockSchema = BlockSchema.extend({
  type: z.literal('visual_explainer'),
  src: z.string(),
  alt: z.string(),
});

export const QuizBlockSchema = BlockSchema.extend({
  type: z.literal('quiz'),
  question: z.string(),
  options: z.array(z.string()),
  answer: z.number(),
});

export const SlideSchema = z.object({
  id: z.string(),
  title: z.string(),
  blocks: z.array(BlockSchema),
});

export const DeckSchema = z.object({
  id: z.string(),
  title: z.string(),
  ageBand: z.enum(['early_years', 'primary', 'secondary', 'tertiary']),
  slides: z.array(SlideSchema),
});

export type DeckInput = z.infer<typeof DeckSchema>;

export default DeckSchema;