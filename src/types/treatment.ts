export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface TreatmentStep {
  title: string;
  description: string;
}

export interface Treatment {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  featured: boolean;

  overview?: string;
  indications?: string[];
  procedure?: string;
  considerations?: string[];
  journey?: TreatmentStep[];
  recovery?: string;
  recoveryPoints?: string[];
  faqs?: TreatmentFAQ[];
}