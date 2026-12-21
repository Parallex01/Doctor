import type { Metadata } from "next";

import SpecialtiesHero from "@/sections/specialties/SpecialtiesHero";
import SpecialtiesGrid from "@/sections/specialties/SpecialtiesGrid";
import AnatomyExplorer from "@/sections/home/AnatomyExplorer";

import PageCTA from "@/components/shared/PageCTA";

export const metadata: Metadata = {
  title: "Clinical Specialties",

  description:
    "Explore gastrointestinal, hepatobiliary, pancreatic and gastrointestinal oncology care at Aarogya Clinic.",
};

export default function SpecialtiesPage() {
  return (
    <>

      <SpecialtiesHero />

      <SpecialtiesGrid />

      <div className="border-t border-olive/20">
        <AnatomyExplorer />
      </div>

      <PageCTA
        title="Care begins with understanding."
        description="Discuss your condition and explore appropriate treatment options through an individual consultation."
      />

    </>
  );
}