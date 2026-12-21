import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import type { Specialty } from "@/types/specialty";

interface SpecialtyOverviewProps {
  specialty: Specialty;
}

export default function SpecialtyOverview({
  specialty,
}: SpecialtyOverviewProps) {
  return (
    <section className="section-padding bg-ivory">
      <Container>

        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

          <TextReveal>
            <span className="eyebrow text-olive">
              Understanding the Specialty
            </span>

            <h2 className="display-heading mt-7">
              An informed
              <em className="block text-olive">
                approach.
              </em>
            </h2>
          </TextReveal>

          <TextReveal>

            <p className="font-serif text-[30px] leading-[1.35] text-charcoal md:text-[38px]">
              {specialty.overview ??
                specialty.description}
            </p>

            <div className="my-10 h-px w-full bg-olive/20" />

            <h3 className="font-serif text-3xl text-olive">
              Treatment considerations
            </h3>

            <p className="mt-5 text-base leading-relaxed text-muted">
              {specialty.approach ??
                specialty.description}
            </p>

          </TextReveal>

        </div>

      </Container>
    </section>
  );
}