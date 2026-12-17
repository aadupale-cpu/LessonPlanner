export interface Block {
  id: string;
  type: BlockType;
  content: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export type BlockType = 'title_hook' | 'visual_explainer' | 'cheat_sheet_summary';

export interface TextBlock extends Block {
  type: 'title_hook' | 'cheat_sheet_summary';
  text: string;
}

export interface ImageBlock extends Block {
  type: 'visual_explainer';
  src: string;
  alt: string;
}

export interface QuizBlock {
  id: string;
  type: 'quiz';
  question: string;
  options: string[];
  answer: number;
  content?: string;
}

export interface Deck {
  id: string;
  title: string;
  ageBand: AgeBand;
  slides: Slide[];
}

export interface Slide {
  id: string;
  title: string;
  blocks: Block[];
}

export type AgeBand = 'early_years' | 'primary' | 'secondary' | 'tertiary';

export const AgeBandLabels: Record<AgeBand, string> = {
  early_years: 'Early Years',
  primary: 'Primary',
  secondary: 'Secondary',
  tertiary: 'Tertiary'
};