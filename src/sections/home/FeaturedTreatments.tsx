import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import TextReveal from "@/components/ui/TextReveal";
import TreatmentCard from "@/components/medical/TreatmentCard";

import { treatments } from "@/data/treatments";

export default function FeaturedTreatments() {
  const featured = treatments
    .filter((treatment) => treatment.featured)
    .slice(0, 3);

  return (
    <section className="section-padding bg-ivory">
      <Container>
        <TextReveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Treatment & procedures"
              title={
                <>
                  Advanced care.
                  <br />
                  <em className="text-olive">
                    Individual approach.
                  </em>
                </>
              }
            />

            <Button href="/treatments" variant="outline">
              View All Treatments
            </Button>
          </div>
        </TextReveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((treatment) => (
            <TextReveal key={treatment.id}>
              <TreatmentCard treatment={treatment} />
            </TextReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}