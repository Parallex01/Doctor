import type { Metadata } from "next";

import AboutHero from "@/sections/about/AboutHero";
import DoctorBiography from "@/sections/about/DoctorBiography";
import Qualifications from "@/sections/about/Qualifications";
import CareerTimeline from "@/sections/about/CareerTimeline";
import AreasOfExpertise from "@/sections/about/AreasOfExpertise";
import Memberships from "@/sections/about/Memberships";
import TreatmentPhilosophy from "@/sections/about/TreatmentPhilosophy";

import PageCTA from "@/components/shared/PageCTA";

export const metadata: Metadata = {
  title: "About Dr. Arjun Rathore",

  description:
    "Learn about the approach to gastrointestinal, liver and pancreatic surgical care at Aarogya Clinic.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      <DoctorBiography />

      <Qualifications />

      <CareerTimeline />

      <AreasOfExpertise />

      <Memberships />

      <TreatmentPhilosophy />

      <PageCTA />
    </>
  );
}