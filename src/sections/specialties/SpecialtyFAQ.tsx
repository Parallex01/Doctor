import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import Accordion from "@/components/ui/Accordion";

import type { Specialty } from "@/types/specialty";

export default function SpecialtyFAQ({
  specialty,
}: {
  specialty: Specialty;
}) {
  if (!specialty.faqs?.length) {
    return null;
  }

  return (
    <section className="section-padding bg-ivory">
      <Container>

        <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">
              Patient Information
            </span>

            <h2 className="display-heading mt-7">
              Questions,
              <em className="block text-olive">
                answered.
              </em>
            </h2>

            <p className="mt-7 max-w-sm text-muted">
              General information to help you prepare
              for a more informed discussion during
              your consultation.
            </p>

          </TextReveal>

          <TextReveal>
            <Accordion items={specialty.faqs} />
          </TextReveal>

        </div>

      </Container>
    </section>
  );
}