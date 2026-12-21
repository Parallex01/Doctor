import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";
import Button from "@/components/ui/Button";

import { patientJourney } from "@/data/patient-journey";

export default function RecoveryAndFollowup() {
  const stage = patientJourney[3];

  return (
    <section
      id={stage.slug}
      className="section-padding scroll-mt-24 bg-ivory"
    >

      <Container>

        <div className="grid items-start gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          {/* Photograph and supporting note */}

          <div>

            <ImageReveal className="relative aspect-[4/5] overflow-hidden bg-[#dfe2d8]">

              <img
                src={stage.image}
                alt={stage.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />

            </ImageReveal>

            <TextReveal>

              <div className="mt-6 border-l border-olive/40 py-2 pl-6">

                <p className="font-serif text-2xl italic leading-relaxed text-olive">

                  Recovery is personal.
                  Your care should be too.

                </p>

              </div>

            </TextReveal>

          </div>

          {/* Recovery information */}

          <TextReveal>

            <span className="eyebrow text-olive">

              {stage.id} — {stage.title}

            </span>

            <h2 className="mt-7 font-serif text-[clamp(48px,5.5vw,90px)] leading-[0.98]">

              {stage.heading}

              <em className="mt-2 block font-normal text-olive">

                {stage.emphasis}

              </em>

            </h2>

            <div className="mt-8 space-y-5">

              {stage.content.map((paragraph) => (

                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-muted"
                >

                  {paragraph}

                </p>

              ))}

            </div>

            <ul className="mt-10 border-t border-olive/25">

              {stage.points.map((point) => (

                <li
                  key={point}
                  className="flex items-center gap-5 border-b border-olive/25 py-5 text-sm md:text-base"
                >

                  <span className="h-px w-6 shrink-0 bg-olive" />

                  {point}

                </li>

              ))}

            </ul>

            <div className="mt-9 bg-[#e8e9e1] p-6 md:p-8">

              <h3 className="font-serif text-3xl text-olive">

                Important to remember.

              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted">

                {stage.note}

              </p>

            </div>

            <div className="mt-9">

              <Button
                href="/patient-resources"
                variant="outline"
              >

                Explore Patient Resources

              </Button>

            </div>

          </TextReveal>

        </div>

      </Container>

    </section>
  );
}