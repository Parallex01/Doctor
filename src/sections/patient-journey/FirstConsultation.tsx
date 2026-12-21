import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";
import Button from "@/components/ui/Button";

import { patientJourney } from "@/data/patient-journey";

export default function FirstConsultation() {
  const stage = patientJourney[0];

  return (
    <section
      id={stage.slug}
      className="section-padding scroll-mt-24 bg-ivory"
    >

      <Container>

        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">

          <ImageReveal className="relative aspect-[4/5] overflow-hidden bg-[#dfe2d8]">

            <img
              src={stage.image}
              alt={stage.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />

          </ImageReveal>

          <TextReveal>

            <span className="eyebrow text-olive">

              {stage.id} — {stage.title}

            </span>

            <h2 className="mt-7 font-serif text-[clamp(46px,5vw,82px)] leading-[0.98]">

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

            <ul className="mt-9 border-t border-olive/25">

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

            <div className="mt-8 border-l border-olive/40 pl-5">

              <p className="text-sm leading-relaxed text-muted">

                {stage.note}

              </p>

            </div>

            <div className="mt-9">

              <Button href="/appointment">

                Request a Consultation

              </Button>

            </div>

          </TextReveal>

        </div>

      </Container>

    </section>
  );
}