import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import type { Treatment } from "@/types/treatment";

export default function RecoveryInformation({
  treatment,
}: {
  treatment: Treatment;
}) {
  return (
    <section
      id="recovery"
      className="section-padding scroll-mt-24 bg-ivory"
    >

      <Container>

        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">
              Recovery & Continued Care
            </span>

            <h2 className="display-heading mt-7">

              Beyond the

              <em className="block text-olive">
                procedure.
              </em>

            </h2>

            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              {treatment.recovery}
            </p>

            <div className="mt-10 border-l border-olive/40 pl-6">

              <p className="text-sm leading-relaxed text-muted">
                Recovery information is general
                guidance. Individual instructions
                from your treating team should
                always take precedence.
              </p>

            </div>

          </TextReveal>

          <TextReveal>

            <div className="bg-[#e6e8df] p-8 md:p-12">

              <h3 className="font-serif text-4xl text-olive">
                Recovery considerations.
              </h3>

              <ul className="mt-8 border-t border-olive/25">

                {treatment.recoveryPoints?.map(
                  (point) => (
                    <li
                      key={point}
                      className="flex items-center gap-4 border-b border-olive/25 py-5 text-sm text-charcoal md:text-base"
                    >

                      <span className="h-px w-5 shrink-0 bg-olive" />

                      {point}

                    </li>
                  )
                )}

              </ul>

            </div>

          </TextReveal>

        </div>

      </Container>

    </section>
  );
}