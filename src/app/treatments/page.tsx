import type { Metadata } from "next";

import TreatmentsHero from "@/sections/treatments/TreatmentsHero";
import TreatmentsGrid from "@/sections/treatments/TreatmentsGrid";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import PageCTA from "@/components/shared/PageCTA";

export const metadata: Metadata = {
  title: "Treatments & Procedures",

  description:
    "Explore gastrointestinal, liver, pancreatic, laparoscopic and endoscopic treatment options at Aarogya Clinic.",
};

export default function TreatmentsPage() {
  return (
    <>

      <TreatmentsHero />

      <TreatmentsGrid />

      <section className="section-padding bg-charcoal text-ivory">

        <Container>

          <TextReveal className="mx-auto max-w-5xl text-center">

            <span className="eyebrow text-[#b9c4ad]">
              Our Approach
            </span>

            <h2 className="mt-9 font-serif text-[clamp(44px,5.5vw,84px)] leading-[1.08]">

              The right treatment begins with
              the right understanding.

            </h2>

            <div className="mx-auto mt-9 h-px w-20 bg-[#b9c4ad]/60" />

            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
              Every treatment decision should be
              guided by careful clinical evaluation,
              clear communication and the individual
              needs of the patient.
            </p>

          </TextReveal>

        </Container>

      </section>

      <PageCTA
        title="Explore your treatment options."
        description="Request an individual consultation to discuss your condition, available investigations and appropriate next steps."
      />

    </>
  );
}