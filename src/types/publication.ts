export interface Author {
  name: string;
  marker: string;
  isHighlighted: boolean;
}

export type ResearchArea =
  | 'humanoid-loco-manipulation'
  | 'learning-from-human-video'
  | 'robotic-foundation-model'
  | 'other';

/** Fields consumed by the publication list and research roadmap. */
export interface Publication {
  id: string;
  title: string;
  authors: Author[];
  year: number;
  month?: number;
  venue?: string;
  journal?: string;
  conference?: string;
  doi?: string;
  url?: string;
  code?: string;
  website?: string;
  abstract?: string;
  description?: string;
  selected: boolean;
  preview?: string;
  previewVideo?: string;
  previewRatio?: string;
  researchArea: ResearchArea;
}
