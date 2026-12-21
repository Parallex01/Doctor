export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  treatment?: string;
}

export const testimonials: Testimonial[] = [];