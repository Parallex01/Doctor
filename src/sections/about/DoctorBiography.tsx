import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

export default function DoctorBiography() {
  return (
    <section className="section-padding border-t border-black/10 bg-ivory">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <TextReveal>
            <span className="eyebrow text-olive">
              Approach to Care
            </span>

            <h2 className="display-heading mt-7">
              Medicine with
              <em className="block text-olive">
                understanding.
              </em>
            </h2>
          </TextReveal>

          <TextReveal className="space-y-6 text-base text-muted md:text-lg">

            <p>
              Gastrointestinal and hepatopancreatobiliary
              conditions often require careful evaluation,
              detailed investigation and individualised
              treatment planning.
            </p>

            <p>
              The approach to surgical care begins with
              understanding the patient&apos;s medical history,
              concerns and circumstances before discussing
              the available treatment options.
            </p>

            <p>
              Clear communication remains central throughout
              the process, from the initial consultation
              to treatment planning and postoperative care.
            </p>

            <p>
              Every treatment decision should reflect the
              patient&apos;s clinical needs, preferences and
              overall well-being.
            </p>

          </TextReveal>

        </div>
      </Container>
    </section>
  );
}
