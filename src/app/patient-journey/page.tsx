import type { Metadata } from "next";

import JourneyHero from "@/sections/patient-journey/JourneyHero";

import JourneyTimeline from "@/sections/patient-journey/JourneyTimeline";

import FirstConsultation from "@/sections/patient-journey/FirstConsultation";

import DiagnosisAndPlanning from "@/sections/patient-journey/DiagnosisAndPlanning";

import TreatmentProcess from "@/sections/patient-journey/TreatmentProcess";

import RecoveryAndFollowup from "@/sections/patient-journey/RecoveryAndFollowup";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import PageCTA from "@/components/shared/PageCTA";

export const metadata: Metadata = {
  title: "Your Patient Journey",

  description:
    "Understand the patient journey at Aarogya Clinic, from your first consultation and clinical assessment to personalised treatment, recovery and follow-up care.",
};

export default function PatientJourneyPage() {
  return (
    <>

      <JourneyHero />

      {/* Opening editorial statement */}

      <section className="section-padding bg-ivory">

        <Container>

          <TextReveal className="mx-auto max-w-5xl text-center">

            <span className="eyebrow text-olive">

              Understanding Your Care

            </span>

            <h2 className="mt-9 font-serif text-[clamp(42px,5.5vw,84px)] leading-[1.08]">

              Healthcare is more than
              a procedure.

              <em className="mt-2 block font-normal text-olive">

                It is a journey.

              </em>

            </h2>

            <div className="mx-auto my-9 h-px w-24 bg-olive/40" />

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted md:text-lg">

              Understanding what lies ahead can
              help you prepare for conversations,
              ask meaningful questions and make
              informed decisions about your
              healthcare.

            </p>

          </TextReveal>

        </Container>

      </section>

      <JourneyTimeline />

      <FirstConsultation />

      <DiagnosisAndPlanning />

      <TreatmentProcess />

      <RecoveryAndFollowup />

      <PageCTA
        title="Your next step begins here."
        description="Discuss your concerns, understand your options and explore the appropriate next steps in your care."
      />

    </>
  );
}