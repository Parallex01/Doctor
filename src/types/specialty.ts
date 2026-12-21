export interface SpecialtyFAQ {
  question: string;
  answer: string;
}

export interface Specialty {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  anatomy: string;
  conditions: string[];

  overview?: string;
  approach?: string;
  symptoms?: string[];
  faqs?: SpecialtyFAQ[];
}