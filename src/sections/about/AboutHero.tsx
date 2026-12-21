import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";
import Button from "@/components/ui/Button";

import { doctor } from "@/data/doctor";
import { images } from "@/data/images";

export default function AboutHero() {
  return (
    <section className="overflow-hidden bg-ivory pb-16 pt-32 md:pb-24 md:pt-40">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-24">

          <TextReveal>
            <span className="eyebrow text-olive">
              Meet the Doctor
            </span>

            <h1 className="mt-8 font-serif text-[clamp(58px,6vw,104px)] leading-[0.92] text-charcoal">
              Dr. Arjun
              <em className="mt-2 block font-normal text-olive">
                Rathore.
              </em>
            </h1>

            <p className="mt-7 text-sm font-medium uppercase tracking-[0.15em] text-muted">
              {doctor.designation}
            </p>

            <div className="my-8 h-px w-20 bg-olive/40" />

            <p className="max-w-xl text-lg text-muted">
              {doctor.description}
            </p>

            <div className="mt-9">
              <Button href="/appointment">
                Request a Consultation
              </Button>
            </div>
          </TextReveal>

          <ImageReveal className="relative flex min-h-[450px] items-end justify-center overflow-hidden bg-[#d9ddd2] md:min-h-[620px]">

            <img
              src={images.home.doctorHero}
              alt="Illustrative portrait of Dr. Arjun Rathore"
              className="absolute inset-0 h-full w-full object-contain object-bottom"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-charcoal/90 px-7 py-5 text-ivory">
              <p className="font-serif text-3xl">
                {doctor.name}
              </p>

              <p className="mt-1 text-xs uppercase tracking-widest text-white/65">
                {doctor.designation}
              </p>
            </div>

          </ImageReveal>

        </div>
      </Container>
    </section>
  );
}