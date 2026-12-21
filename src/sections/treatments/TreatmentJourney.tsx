"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import useReducedMotion from "@/hooks/useReducedMotion";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import type { Treatment } from "@/types/treatment";

export default function TreatmentJourney({
  treatment,
}: {
  treatment: Treatment;
}) {
  const rootRef =
    useRef<HTMLElement>(null);

  const timelineRef =
    useRef<HTMLDivElement>(null);

  const progressRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (
        !timelineRef.current ||
        !progressRef.current ||
        reducedMotion
      ) {
        return;
      }

      gsap.fromTo(
        progressRef.current,
        {
          scaleY: 0,
        },
        {
          scaleY: 1,
          ease: "none",

          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );
    },
    {
      scope: rootRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  if (!treatment.journey?.length) {
    return null;
  }

  return (
    <section
      ref={rootRef}
      id="journey"
      className="section-padding scroll-mt-24 bg-charcoal text-ivory"
    >

      <Container>

        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

          <div>

            <div className="lg:sticky lg:top-36">

              <TextReveal>

                <span className="eyebrow text-[#b9c4ad]">
                  Your Treatment Journey
                </span>

                <h2 className="mt-8 font-serif text-[clamp(48px,5.5vw,85px)] leading-[0.95]">

                  Every step,

                  <em className="mt-2 block font-normal text-[#b9c4ad]">
                    considered.
                  </em>

                </h2>

                <p className="mt-8 max-w-md text-base leading-relaxed text-white/65">
                  From the initial consultation
                  to continued care, the treatment
                  pathway is shaped by individual
                  clinical needs.
                </p>

              </TextReveal>

            </div>

          </div>

          <div
            ref={timelineRef}
            className="relative ml-2"
          >

            {/* Static timeline track */}

            <div className="absolute bottom-0 left-0 top-0 w-px bg-white/15" />

            {/* Scroll-driven progress */}

            <div
              ref={progressRef}
              className="absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-[#b9c4ad]"
            />

            {treatment.journey.map(
              (step, index) => (
                <div
                  key={step.title}
                  className="relative pb-20 pl-10 last:pb-5 md:pb-28 md:pl-16"
                >

                  <span className="absolute -left-[5px] top-2 h-[11px] w-[11px] rounded-full border border-[#b9c4ad] bg-charcoal" />

                  <TextReveal>

                    <span className="text-xs uppercase tracking-[0.18em] text-[#b9c4ad]">
                      Stage{" "}
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <h3 className="mt-5 font-serif text-4xl md:text-5xl">
                      {step.title}
                    </h3>

                    <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">
                      {step.description}
                    </p>

                  </TextReveal>

                </div>
              )
            )}

          </div>

        </div>

      </Container>

    </section>
  );
}