"use client";

import { useRef } from "react";

import { useGSAP } from "@/lib/gsap";
import { animateTimeline } from "@/animations/timeline.animation";
import useReducedMotion from "@/hooks/useReducedMotion";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

import { patientJourney } from "@/data/patient-journey";

export default function PatientJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      animateTimeline(ref.current);
    },
    {
      scope: ref,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <section className="section-padding bg-ivory">
      <Container>
        <SectionHeading
          eyebrow="Your patient journey"
          align="center"
          title={
            <>
              With you,
              <br />
              <em className="text-olive">
                every step of the way.
              </em>
            </>
          }
          description="A structured approach to help you understand what to expect throughout your care."
        />

        <div
          ref={ref}
          className="relative mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-4"
        >
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-olive/20 lg:block">
            <div
              data-journey-line
              className="h-full w-full origin-left bg-olive"
            />
          </div>

          {patientJourney.map((step) => (
            <div
              key={step.id}
              data-journey-step
              className="relative"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-olive bg-ivory font-serif text-2xl text-olive">
                {step.id}
              </div>

              <h3 className="mt-8 font-serif text-3xl">
                {step.title}
              </h3>

              <p className="mt-4 text-sm text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button href="/patient-journey" variant="outline">
            Understand Your Journey
          </Button>
        </div>
      </Container>
    </section>
  );
}