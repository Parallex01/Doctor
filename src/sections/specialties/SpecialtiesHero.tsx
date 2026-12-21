import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import { images } from "@/data/images";

export default function SpecialtiesHero() {
  return (
    <section className="relative isolate flex min-h-[620px] items-end overflow-hidden bg-charcoal pb-20 pt-40 text-ivory md:min-h-[720px] md:pb-28">

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
      >
        <img
          src={images.specialties.hero}
          alt=""
          className="h-full w-full object-cover object-center opacity-35"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#151b1c] via-[#151b1c]/80 to-[#151b1c]/20" />

      <Container>
        <TextReveal className="max-w-5xl">

          <span className="eyebrow text-white/65">
            Clinical Specialties
          </span>

          <h1 className="mt-9 font-serif text-[clamp(58px,7.5vw,124px)] leading-[0.92]">

            Specialised care.

            <em className="mt-3 block font-normal text-[#b9c4ad]">
              Personal by nature.
            </em>

          </h1>

          <div className="mt-10 h-px w-20 bg-white/35" />

          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Explore our areas of gastrointestinal,
            hepatobiliary and pancreatic surgical care,
            with treatment planning centred on individual
            clinical needs.
          </p>

        </TextReveal>
      </Container>

    </section>
  );
}