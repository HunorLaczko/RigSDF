export type SectionId =
  | 'abstract'
  | 'videos'
  | 'architecture'
  | 'highlights'
  | 'results'
  | 'presentation'
  | 'citation';

export type Section = {
  id: SectionId;
  label: string;
};

// Single source for the header links, the disclosure panel, and the page sections.
export const sections: readonly Section[] = [
  { id: 'abstract', label: 'Abstract' },
  { id: 'videos', label: 'Demos' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'results', label: 'Results' },
  { id: 'presentation', label: 'Presentation' },
  { id: 'citation', label: 'Citation' },
];
