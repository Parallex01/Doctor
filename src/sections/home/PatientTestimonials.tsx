"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

import Container from "@/components/ui/Container";
import { testimonials } from "@/data/testimonials";

export default function PatientTestimonials() {
  const [active, setActive] = useState(0);

  if (testimonials.length === 0) return null;

  const testimonial = testimonials[active];

  function changeTestimonial(direction: number) {
    setActive(
      (previous) =>
        (previous + direction + testimonials.length) %
        testimonials.length
    );
  }

  return (
    <section className="section-padding bg-ivory">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span className="eyebrow text-olive">
            Patient experiences
          </span>

          <Quote
            size={48}
            strokeWidth={1}
            className="mx-auto mb-8 mt-12 text-olive-light"
          />

          <blockquote
            aria-live="polite"
            className="font-serif text-[clamp(36px,5vw,65px)] leading-tight"
          >
            “{testimonial.quote}”
          </blockquote>

          <p className="mt-8 font-medium">
            {testimonial.name}
          </p>

          {testimonial.treatment && (
            <p className="mt-2 text-xs text-muted">
              {testimonial.treatment}
            </p>
          )}

          <div className="mt-10 flex justify-center gap-4">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => changeTestimonial(-1)}
              className="rounded-full border border-olive/30 p-4"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => changeTestimonial(1)}
              className="rounded-full border border-olive/30 p-4"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}