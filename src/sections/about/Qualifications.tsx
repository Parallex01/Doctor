import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import QualificationCard from "@/components/medical/QualificationCard";

import { qualifications } from "@/data/qualifications";

export default function Qualifications() {
  if (qualifications.length === 0) {
    return null;
  }

  return (
    <section className="section-padding bg-ivory">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2">

          <TextReveal>
            <span className="eyebrow text-olive">
              Education & Training
            </span>

            <h2 className="display-heading mt-7">
              Professional
              <em className="block text-olive">
                qualifications.
              </em>
            </h2>
          </TextReveal>

          <div className="border-t border-olive/20">
            {qualifications.map((qualification, index) => (
              <TextReveal key={index}>
                <QualificationCard
                  qualification={qualification}
                />
              </TextReveal>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}