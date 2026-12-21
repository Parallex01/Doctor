import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import Accordion from "@/components/ui/Accordion";

import type { Treatment } from "@/types/treatment";

export default function TreatmentFAQ({
  treatment,
}: {
  treatment: Treatment;
}) {
  if (!treatment.faqs?.length) {
    return null;
  }

  return (
    <section
      id="faq"
      className="section-padding scroll-mt-24 border-t border-olive/20 bg-cream"
    >

      <Container>

        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">
              Patient Questions
            </span>

            <h2 className="display-heading mt-7">

              Understand

              <em className="block text-olive">
                your options.
              </em>

            </h2>

            <p className="mt-7 max-w-sm text-muted">
              Answers to common questions about
              assessment, treatment planning
              and recovery.
            </p>

          </TextReveal>

          <TextReveal>

            <Accordion
              items={treatment.faqs}
            />

          </TextReveal>

        </div>

      </Container>

    </section>
  );
}