export interface ResourceSection {
  id: string;
  title: string;
  paragraphs: string[];
  points?: string[];
}

export interface Resource {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  introduction: string;
  sections: ResourceSection[];
  checklist: string[];
  importantNote: string;
}