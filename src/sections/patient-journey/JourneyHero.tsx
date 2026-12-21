import { ArrowDown } from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import { images } from "@/data/images";

export default function JourneyHero() {
  return (
    <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-charcoal pb-20 pt-40 text-ivory md:pb-28">

      {/* Background photograph */}

      <div className="absolute inset-0 -z-20">

        <img
          src={images.patientCare.hero}
          alt="Illustrative doctor and patient consultation"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />

      </div>

      {/* Readability overlays */}

      <div className="absolute inset-0 -z-10 bg-black/35" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#171c1e] via-[#171c1e]/80 to-transparent" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#171c1e]/80 to-transparent" />

      <Container>

        <div className="max-w-5xl">

          <TextReveal>

            <span className="eyebrow text-[#b9c4ad]">
              The Patient Experience
            </span>

            <h1 className="mt-8 font-serif text-[clamp(60px,8vw,132px)] font-medium leading-[0.92] tracking-[-0.035em]">

              Your journey.

              <em className="mt-3 block font-normal text-[#b9c4ad]">
                Our commitment.
              </em>

            </h1>

            <div className="my-10 h-px w-24 bg-white/30" />

            <p className="max-w-xl text-base leading-relaxed text-white/75 md:text-lg">

              From your first conversation to
              continued care, understand what to
              expect at every stage of your
              healthcare journey.

            </p>

            <a
              href="#journey-timeline"
              className="group mt-12 inline-flex items-center gap-5 text-sm font-medium text-ivory"
            >

              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 transition-colors duration-300 group-hover:bg-ivory group-hover:text-charcoal">

                <ArrowDown
                  size={20}
                  strokeWidth={1.3}
                />

              </span>

              Discover Your Journey

            </a>

          </TextReveal>

        </div>

      </Container>

    </section>
  );
}