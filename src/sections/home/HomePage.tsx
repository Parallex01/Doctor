import Hero from "./Hero";
import SpecialtiesStrip from "./SpecialtiesStrip";
import DoctorIntroduction from "./DoctorIntroduction";
import AnatomyExplorer from "./AnatomyExplorer";
import FeaturedTreatments from "./FeaturedTreatments";
import CarePhilosophy from "./CarePhilosophy";
import PatientJourney from "./PatientJourney";
import ClinicShowcase from "./ClinicShowcase";
import PatientTestimonials from "./PatientTestimonials";
import LatestArticles from "./LatestArticles";
import HomeCTA from "./HomeCTA";

export default function HomePage() {
  return (
    <>
      <Hero />

      <SpecialtiesStrip />

      <DoctorIntroduction />

      <AnatomyExplorer />

      <FeaturedTreatments />

      <CarePhilosophy />

      <PatientJourney />

      <ClinicShowcase />

      <PatientTestimonials />

      <LatestArticles />

      <HomeCTA />
    </>
  );
}