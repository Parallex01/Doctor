import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import Button from "@/components/ui/Button";

const considerations = [
  {
    title: "Insurance eligibility",

    description:
      "Confirm whether your insurance policy covers the proposed consultation, investigations or treatment.",
  },

  {
    title: "Pre-authorisation",

    description:
      "Check whether approval from your insurance provider is required before a planned procedure.",
  },

  {
    title: "Required documentation",

    description:
      "Ask your insurance provider which medical reports, identification documents and forms are required.",
  },

  {
    title: "Financial arrangements",

    description:
      "Discuss estimated costs, exclusions and potential out-of-pocket expenses before treatment.",
  },
];

export default function InsuranceInformation() {
  return (
    <section className="section-padding bg-[#e8e9e1]">

      <Container>

        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">

              Financial Preparation

            </span>

            <h2 className="mt-8 font-serif text-[clamp(48px,5.5vw,86px)] leading-[0.98]">

              Understanding

              <em className="mt-2 block font-normal text-olive">

                the arrangements.

              </em>

            </h2>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-muted">

              Understanding insurance requirements
              and financial arrangements in advance
              may help you prepare for your
              healthcare experience.

            </p>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">

              Coverage and eligibility depend on
              your individual insurance policy,
              healthcare provider and proposed
              treatment.

            </p>

            <div className="mt-10">

              <Button
                href="/contact"
                variant="outline"
              >

                Contact Our Clinic

              </Button>

            </div>

          </TextReveal>

          <div className="border-t border-olive/25">

            {considerations.map((item) => (

              <TextReveal key={item.title}>

                <article className="border-b border-olive/25 py-8">

                  <h3 className="font-serif text-3xl text-charcoal md:text-4xl">

                    {item.title}

                  </h3>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">

                    {item.description}

                  </p>

                </article>

              </TextReveal>

            ))}

          </div>

        </div>

      </Container>

    </section>
  );
}