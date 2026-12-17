export type BlockType = 'text' | 'image' | 'quiz' | 'code';

export interface Block {
  id: string;
  type: BlockType;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextBlock extends Block {
  type: 'text';
  content: string;
}

export interface ImageBlock extends Block {
  type: 'image';
  src: string;
  alt: string;
}

export interface QuizBlock extends Block {
  type: 'quiz';
  question: string;
  options: { id: string; label: string; isCorrect: boolean }[];
}

export interface CodeBlock extends Block {
  type: 'code';
  language: string;
  code: string;
}