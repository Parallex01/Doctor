import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import SpecialtyCard from "@/components/medical/SpecialtyCard";

import { specialties } from "@/data/specialties";

export default function SpecialtiesGrid() {
  return (
    <section
      id="clinical-specialties"
      className="section-padding bg-ivory"
    >
      <Container>

        <div className="mb-20 grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">

          <TextReveal>
            <span className="eyebrow text-olive">
              Areas of Expertise
            </span>

            <h2 className="display-heading mt-7">
              Understanding
              <em className="block text-olive">
                your condition.
              </em>
            </h2>
          </TextReveal>

          <TextReveal>
            <p className="max-w-md text-base text-muted">
              Different conditions require different
              approaches. Explore the clinical specialties
              to understand their scope, common conditions
              and treatment considerations.
            </p>
          </TextReveal>

        </div>

        <div>
          {specialties.map((specialty, index) => (
            <SpecialtyCard
              key={specialty.id}
              specialty={specialty}
              index={index}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}