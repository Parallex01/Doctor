import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import { career } from "@/data/career";

export default function CareerTimeline() {
  if (career.length === 0) {
    return null;
  }

  return (
    <section className="section-padding bg-cream">
      <Container>

        <TextReveal className="mb-16">
          <span className="eyebrow text-olive">
            Professional Journey
          </span>

          <h2 className="display-heading mt-7">
            A career in medicine.
          </h2>
        </TextReveal>

        <div className="relative ml-3 border-l border-olive/30">

          {career.map((entry, index) => (
            <TextReveal
              key={index}
              className="relative pb-14 pl-10 last:pb-0 md:pl-16"
            >
              <span className="absolute -left-[5px] top-3 h-[9px] w-[9px] rounded-full bg-olive" />

              <p className="text-sm text-muted">
                {entry.period}
              </p>

              <h3 className="mt-3 font-serif text-4xl">
                {entry.role}
              </h3>

              <p className="mt-3 text-olive">
                {entry.institution}
              </p>

              {entry.description && (
                <p className="mt-4 max-w-2xl text-muted">
                  {entry.description}
                </p>
              )}

            </TextReveal>
          ))}

        </div>
      </Container>
    </section>
  );
}