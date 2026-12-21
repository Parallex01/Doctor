import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import TextReveal from "@/components/ui/TextReveal";

import { images } from "@/data/images";

export default function HomeCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal py-24 text-ivory md:py-36">
      <img
        src={images.about.consultation}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#202b22]/95 via-[#202b22]/85 to-[#202b22]/50" />

      <Container>
        <TextReveal className="max-w-3xl">
          <span className="eyebrow mb-7 text-white/70">
            Your health matters
          </span>

          <h2 className="display-heading">
            Every journey begins
            <br />

            <em className="text-[#c1cbb5]">
              with a conversation.
            </em>
          </h2>

          <p className="mt-7 max-w-lg text-sm text-white/75">
            Discuss your concerns, understand your options
            and take the next step towards informed care.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/appointment" variant="light">
              Request a Consultation
            </Button>

            <Button href="/contact" variant="outline">
              Contact Our Clinic
            </Button>
          </div>
        </TextReveal>
      </Container>
    </section>
  );
}