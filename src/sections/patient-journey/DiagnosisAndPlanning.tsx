import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";

import { patientJourney } from "@/data/patient-journey";

export default function DiagnosisAndPlanning() {
  const stage = patientJourney[1];

  return (
    <section
      id={stage.slug}
      className="section-padding scroll-mt-24 bg-[#e8e9e1]"
    >

      <Container>

        {/* Section introduction */}

        <div className="mb-14 grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">

              {stage.id} — {stage.title}

            </span>

            <h2 className="mt-7 font-serif text-[clamp(48px,5.8vw,94px)] leading-[0.98]">

              {stage.heading}

              <em className="mt-2 block font-normal text-olive">

                {stage.emphasis}

              </em>

            </h2>

          </TextReveal>

          <TextReveal>

            <p className="max-w-lg text-base leading-relaxed text-muted md:text-lg">

              {stage.content[0]}

            </p>

          </TextReveal>

        </div>

        {/* Wide editorial photograph */}

        <ImageReveal className="relative aspect-[4/3] overflow-hidden bg-[#cbd0c5] md:aspect-[2.3/1]">

          <img
            src={stage.image}
            alt={stage.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover"
          />

        </ImageReveal>

        {/* Supporting information */}

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          <TextReveal>

            <h3 className="font-serif text-4xl leading-tight md:text-5xl">

              From investigation
              to understanding.

            </h3>

            <p className="mt-7 text-base leading-relaxed text-muted">

              {stage.content[1]}

            </p>

            <p className="mt-6 border-l border-olive/40 pl-5 text-sm leading-relaxed text-muted">

              {stage.note}

            </p>

          </TextReveal>

          <div className="border-t border-olive/25">

            {stage.points.map((point, index) => (

              <TextReveal key={point}>

                <div className="flex items-center gap-6 border-b border-olive/25 py-6">

                  <span className="text-xs text-olive">

                    {String(index + 1).padStart(
                      2,
                      "0"
                    )}

                  </span>

                  <h4 className="font-serif text-[27px] leading-tight md:text-[32px]">

                    {point}

                  </h4>

                </div>

              </TextReveal>

            ))}

          </div>

        </div>

      </Container>

    </section>
  );
}