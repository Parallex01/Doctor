import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import type { Treatment } from "@/types/treatment";

export default function TreatmentOverview({
  treatment,
}: {
  treatment: Treatment;
}) {
  return (
    <section
      id="overview"
      className="section-padding scroll-mt-24 bg-ivory"
    >

      <Container>

        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">
              Understanding the Procedure
            </span>

            <h2 className="display-heading mt-7">
              A considered
              <em className="block text-olive">
                approach.
              </em>
            </h2>

          </TextReveal>

          <TextReveal>

            <p className="font-serif text-[30px] leading-[1.35] text-charcoal md:text-[40px]">
              {treatment.overview ??
                treatment.description}
            </p>

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted">
              Treatment decisions are based on
              individual clinical assessment,
              appropriate investigations and a
              discussion of available alternatives,
              potential benefits and risks.
            </p>

          </TextReveal>

        </div>

      </Container>

    </section>
  );
}