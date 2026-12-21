import { ArrowDown } from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";

export default function TreatmentsHero() {
  return (
    <section className="overflow-hidden bg-charcoal pb-16 pt-32 text-ivory md:pb-24 md:pt-40">

      <Container>

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">

          <TextReveal>

            <span className="eyebrow text-[#b9c4ad]">
              Treatments & Procedures
            </span>

            <h1 className="mt-8 font-serif text-[clamp(54px,6.5vw,108px)] leading-[0.95]">

              Precision in
              treatment.

              <em className="mt-3 block font-normal text-[#b9c4ad]">
                Clarity in care.
              </em>

            </h1>

            <div className="my-9 h-px w-20 bg-white/25" />

            <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Individualised surgical assessment and
              carefully considered treatment options
              for gastrointestinal, liver and
              pancreatic conditions.
            </p>

            <a
              href="#treatment-catalogue"
              className="group mt-10 inline-flex items-center gap-8 border border-white/30 px-7 py-4 text-sm transition-colors duration-300 hover:bg-ivory hover:text-charcoal"
            >

              Explore Treatments

              <ArrowDown
                size={19}
                strokeWidth={1.4}
                className="transition-transform group-hover:translate-y-1"
              />

            </a>

          </TextReveal>

          <ImageReveal className="relative aspect-[4/5] overflow-hidden bg-[#303a32] lg:aspect-[5/6]">

            <img
              src={images.treatments.laparoscopic}
              alt="Illustrative surgical environment"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />

          </ImageReveal>

        </div>

      </Container>

    </section>
  );
}