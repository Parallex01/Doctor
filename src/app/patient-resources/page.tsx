import type { Metadata } from "next";

import ResourcesHero from "@/sections/patient-resources/ResourcesHero";

import ResourcesGrid from "@/sections/patient-resources/ResourcesGrid";

import PreparationGuides from "@/sections/patient-resources/PreparationGuides";

import InsuranceInformation from "@/sections/patient-resources/InsuranceInformation";

import Downloads from "@/sections/patient-resources/Downloads";

import PageCTA from "@/components/shared/PageCTA";

export const metadata: Metadata = {
  title: "Patient Resources",

  description:
    "Explore consultation guides, treatment preparation information, surgical recovery resources and practical patient checklists at Aarogya Clinic.",
};

export default function PatientResourcesPage() {
  return (
    <>

      <ResourcesHero />

      <ResourcesGrid />

      <PreparationGuides />

      <InsuranceInformation />

      <Downloads />

      <PageCTA
        title="Information is the beginning of informed care."
        description="For questions specific to your health, arrange a consultation to discuss your individual circumstances and available options."
      />

    </>
  );
}