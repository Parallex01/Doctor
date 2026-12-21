import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import Button from "@/components/ui/Button";

import type { Specialty } from "@/types/specialty";

export default function ConditionsTreated({
  specialty,
}: {
  specialty: Specialty;
}) {
  return (
    <section className="section-padding bg-cream">
      <Container>

        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">
              Clinical Conditions
            </span>

            <h2 className="display-heading mt-7">
              Conditions
              <em className="block text-olive">
                evaluated.
              </em>
            </h2>

            <p className="mt-7 max-w-md text-muted">
              Clinical assessment helps determine the
              underlying condition and whether further
              investigations or treatment are necessary.
            </p>

            <div className="mt-9">
              <Button href="/appointment">
                Discuss Your Concerns
              </Button>
            </div>

          </TextReveal>

          <div className="border-t border-olive/25">

            {specialty.conditions.map(
              (condition, index) => (
                <TextReveal key={condition}>

                  <div className="grid grid-cols-[35px_1fr_24px] items-center gap-5 border-b border-olive/25 py-7 md:py-9">

                    <span className="text-xs text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="font-serif text-3xl md:text-4xl">
                      {condition}
                    </h3>

                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.2}
                      className="text-olive"
                    />

                  </div>

                </TextReveal>
              )
            )}

          </div>

        </div>

        {specialty.symptoms &&
          specialty.symptoms.length > 0 && (
            <div className="mt-24 grid gap-12 border-t border-olive/25 pt-16 lg:grid-cols-2 lg:gap-24">

              <TextReveal>

                <h3 className="font-serif text-4xl md:text-5xl">
                  When to seek medical advice.
                </h3>

                <p className="mt-5 max-w-md text-muted">
                  Persistent or unexplained symptoms
                  deserve appropriate medical evaluation.
                  These symptoms can have many different
                  causes and do not establish a diagnosis.
                </p>

              </TextReveal>

              <TextReveal>

                <ul className="space-y-5">
                  {specialty.symptoms.map(
                    (symptom) => (
                      <li
                        key={symptom}
                        className="flex items-center gap-4 text-base text-charcoal"
                      >
                        <span className="h-px w-6 shrink-0 bg-olive" />

                        {symptom}
                      </li>
                    )
                  )}
                </ul>

                <p className="mt-8 border-l border-olive/40 pl-5 text-sm text-muted">
                  Seek urgent medical attention for
                  severe or rapidly worsening symptoms,
                  significant bleeding or sudden severe
                  abdominal pain.
                </p>

              </TextReveal>

            </div>
          )}

      </Container>
    </section>
  );
}