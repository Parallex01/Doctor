"use client";

import { useRef } from "react";
import { ArrowDownRight } from "lucide-react";

import { useGSAP } from "@/lib/gsap";

import { animateVerticalJourney } from "@/animations/timeline.animation";

import useReducedMotion from "@/hooks/useReducedMotion";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import { patientJourney } from "@/data/patient-journey";

export default function JourneyTimeline() {
  const rootRef =
    useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!rootRef.current || reducedMotion) {
        return;
      }

      animateVerticalJourney(rootRef.current);
    },
    {
      scope: rootRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={rootRef}
      id="journey-timeline"
      className="section-padding scroll-mt-24 bg-charcoal text-ivory"
    >

      <Container>

        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-28">

          {/* Sticky editorial heading */}

          <div>

            <div className="lg:sticky lg:top-36">

              <TextReveal>

                <span className="eyebrow text-[#b9c4ad]">
                  A Clear Path Forward
                </span>

                <h2 className="mt-8 font-serif text-[clamp(48px,5.5vw,88px)] leading-[0.98]">

                  One journey.

                  <span className="block">
                    Four stages.
                  </span>

                  <em className="mt-3 block font-normal text-[#b9c4ad]">
                    Centred on you.
                  </em>

                </h2>

                <div className="my-9 h-px w-20 bg-white/25" />

                <p className="max-w-md text-base leading-relaxed text-white/65">

                  A structured approach to help
                  you understand the process,
                  prepare for each stage and
                  participate in decisions
                  about your care.

                </p>

                <p className="mt-6 max-w-md text-sm leading-relaxed text-white/50">

                  Your individual pathway may
                  differ depending on your
                  condition and clinical needs.

                </p>

              </TextReveal>

            </div>

          </div>

          {/* Vertical timeline */}

          <div
            data-vertical-track
            className="relative ml-3"
          >

            {/* Background line */}

            <div className="absolute bottom-0 left-0 top-0 w-px bg-white/20" />

            {/* Animated progress line */}

            <div
              data-vertical-progress
              className="absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-[#b9c4ad]"
            />

            {patientJourney.map((stage) => (

              <article
                key={stage.id}
                data-vertical-stage
                className="relative pb-24 pl-10 last:pb-4 md:pb-32 md:pl-16"
              >

                <span
                  data-stage-marker
                  className="absolute -left-[6px] top-2 h-[13px] w-[13px] rounded-full border border-[#b9c4ad] bg-charcoal"
                />

                <div data-stage-content>

                  <span className="text-xs uppercase tracking-[0.16em] text-[#b9c4ad]">

                    Stage {stage.id}

                  </span>

                  <h3 className="mt-5 font-serif text-[38px] leading-tight md:text-[48px]">

                    {stage.title}

                  </h3>

                  <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">

                    {stage.description}

                  </p>

                  <a
                    href={`#${stage.slug}`}
                    className="group mt-7 inline-flex items-center gap-5 border-b border-white/25 pb-2 text-sm text-[#b9c4ad]"
                  >

                    Understand This Stage

                    <ArrowDownRight
                      size={18}
                      strokeWidth={1.4}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                    />

                  </a>

                </div>

              </article>

            ))}

          </div>

        </div>

      </Container>

    </section>
  );
}