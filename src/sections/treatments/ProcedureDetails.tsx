import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import type { Treatment } from "@/types/treatment";

export default function ProcedureDetails({
  treatment,
}: {
  treatment: Treatment;
}) {
  return (
    <section
      id="procedure"
      className="section-padding scroll-mt-24 bg-cream"
    >

      <Container>

        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">
              Clinical Assessment
            </span>

            <h2 className="display-heading mt-7">
              When it may
              <em className="block text-olive">
                be considered.
              </em>
            </h2>

            <p className="mt-7 max-w-lg text-muted">
              The following conditions may warrant
              further evaluation. They do not
              necessarily indicate that a procedure
              is required.
            </p>

          </TextReveal>

          <div className="border-t border-olive/25">

            {treatment.indications?.map(
              (indication, index) => (
                <TextReveal key={indication}>

                  <div className="flex items-center gap-6 border-b border-olive/25 py-8">

                    <span className="text-xs text-muted">
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <h3 className="font-serif text-3xl text-charcoal md:text-4xl">
                      {indication}
                    </h3>

                  </div>

                </TextReveal>
              )
            )}

          </div>

        </div>

        <div className="mt-24 grid gap-14 border-t border-olive/25 pt-16 lg:grid-cols-2 lg:gap-24">

          <TextReveal>

            <h3 className="font-serif text-4xl md:text-5xl">
              About the procedure.
            </h3>

            <p className="mt-7 text-base leading-relaxed text-muted">
              {treatment.procedure}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              Your treating team will explain the
              proposed approach, alternatives,
              expected benefits and possible
              complications before treatment.
            </p>

          </TextReveal>

          <TextReveal>

            <h3 className="font-serif text-4xl md:text-5xl">
              Clinical considerations.
            </h3>

            <ul className="mt-7 border-t border-olive/20">

              {treatment.considerations?.map(
                (consideration) => (
                  <li
                    key={consideration}
                    className="flex items-center gap-5 border-b border-olive/20 py-5 text-base text-muted"
                  >

                    <span className="h-px w-6 shrink-0 bg-olive" />

                    {consideration}

                  </li>
                )
              )}

            </ul>

          </TextReveal>

        </div>

      </Container>

    </section>
  );
}