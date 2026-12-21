import { ArrowDown } from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";

export default function ResourcesHero() {
  return (
    <section className="overflow-hidden bg-ivory pb-20 pt-36 md:pb-28 md:pt-44">

      <Container>

        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-olive">

              Patient Resources

            </span>

            <h1 className="mt-8 font-serif text-[clamp(60px,7.5vw,120px)] leading-[0.92] tracking-[-0.035em] text-charcoal">

              Knowledge.

              <span className="block">

                Confidence.

              </span>

              <em className="mt-2 block font-normal text-olive">

                Clarity.

              </em>

            </h1>

            <div className="my-10 h-px w-24 bg-olive/40" />

            <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">

              Practical information and thoughtfully
              organised resources to help you
              prepare for each stage of your
              healthcare journey.

            </p>

            <a
              href="#resource-library"
              className="group mt-10 inline-flex items-center gap-8 border border-olive/50 px-7 py-4 text-sm font-medium text-olive transition-colors duration-300 hover:bg-olive hover:text-white"
            >

              Explore Resources

              <ArrowDown
                size={19}
                strokeWidth={1.3}
                className="transition-transform group-hover:translate-y-1"
              />

            </a>

          </TextReveal>

          <ImageReveal className="aspect-[4/5] bg-[#dfe2d8]">

            <img
              src={images.patientCare.hero}
              alt="Illustrative healthcare consultation"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />

          </ImageReveal>

        </div>

      </Container>

    </section>
  );
}