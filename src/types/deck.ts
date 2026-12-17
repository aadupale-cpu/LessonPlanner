export type AgeBand = 'early_years' | 'primary' | 'secondary' | 'adult';

export type SlideBlockType =
  | 'title_hook'
  | 'visual_explainer'
  | 'mcq_checkpoint'
  | 'drag_match'
  | 'diagram_hotspot'
  | 'hands_on_activity'
  | 'cheat_sheet_summary';

export interface SpeakerNotes {
  talkingPoints: string[];
  estimatedMinutes: number;
  simplerFallback: string;
  classroomPrompt: string;
}

export interface InteractivePayload {
  question?: string;
  options?: { id: string; label: string; isCorrect: boolean; explanation: string }[];
  pairs?: { left: string; right: string }[];
  hotspots?: { xPercent: number; yPercent: number; label: string; detail: string }[];
  materialsNeeded?: string[];
  activitySteps?: string[];
}

export interface Slide {
  id: string;
  order: number;
  blockType: SlideBlockType;
  title: string;
  bullets: string[];
  visualPrompt?: string;
  svgMarkup?: string;
  interactive?: InteractivePayload;
  speakerNotes: SpeakerNotes;
}

export interface Deck {
  id: string;
  title: string;
  subject: 'english' | 'science' | 'math' | 'steam' | 'general';
  ageBand: AgeBand;
  curriculumTag?: string;
  durationMinutes: number;
  createdAt: string;
  updatedAt: string;
  slides: Slide[];
}
