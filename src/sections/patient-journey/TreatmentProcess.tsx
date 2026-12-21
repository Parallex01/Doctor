import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";
import Button from "@/components/ui/Button";

import { patientJourney } from "@/data/patient-journey";

export default function TreatmentProcess() {
  const stage = patientJourney[2];

  return (
    <section
      id={stage.slug}
      className="section-padding scroll-mt-24 overflow-hidden bg-charcoal text-ivory"
    >

      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.95fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-[#b9c4ad]">

              {stage.id} — {stage.title}

            </span>

            <h2 className="mt-8 font-serif text-[clamp(48px,5.5vw,90px)] leading-[0.98]">

              {stage.heading}

              <em className="mt-2 block font-normal text-[#b9c4ad]">

                {stage.emphasis}

              </em>

            </h2>

            <div className="mt-8 space-y-5">

              {stage.content.map((paragraph) => (

                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-white/65"
                >

                  {paragraph}

                </p>

              ))}

            </div>

            <ul className="mt-10 border-t border-white/20">

              {stage.points.map((point) => (

                <li
                  key={point}
                  className="flex items-center gap-5 border-b border-white/20 py-5 text-sm text-white/85 md:text-base"
                >

                  <span className="h-px w-6 shrink-0 bg-[#b9c4ad]" />

                  {point}

                </li>

              ))}

            </ul>

            <p className="mt-8 border-l border-[#b9c4ad]/50 pl-5 text-sm leading-relaxed text-white/55">

              {stage.note}

            </p>

            <div className="mt-10">

              <Button
                href="/treatments"
                variant="light"
              >

                Explore Treatments

              </Button>

            </div>

          </TextReveal>

          <div>

            <ImageReveal className="relative aspect-[4/5] overflow-hidden bg-[#303a32]">

              <img
                src={stage.image}
                alt={stage.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />

            </ImageReveal>

            <p className="mt-4 text-xs tracking-wide text-white/45">

              Illustrative surgical environment

            </p>

          </div>

        </div>

      </Container>

    </section>
  );
}