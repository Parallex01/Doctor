import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import { memberships } from "@/data/memberships";

export default function Memberships() {
  if (memberships.length === 0) {
    return null;
  }

  return (
    <section className="section-padding bg-ivory">
      <Container>

        <TextReveal>
          <span className="eyebrow text-olive">
            Professional Affiliations
          </span>

          <h2 className="display-heading mt-7">
            Memberships.
          </h2>
        </TextReveal>

        <div className="mt-12 grid gap-x-14 md:grid-cols-2">

          {memberships.map((membership, index) => (
            <TextReveal
              key={index}
              className="border-b border-olive/20 py-8"
            >
              <h3 className="font-serif text-3xl">
                {membership.organisation}
              </h3>

              {membership.designation && (
                <p className="mt-3 text-muted">
                  {membership.designation}
                </p>
              )}

            </TextReveal>
          ))}

        </div>

      </Container>
    </section>
  );
}