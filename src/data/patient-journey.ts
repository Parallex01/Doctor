import { images } from "@/data/images";

export interface PatientJourneyStage {
  id: string;
  slug: string;
  title: string;
  description: string;
  heading: string;
  emphasis: string;
  content: string[];
  image: string;
  imageAlt: string;
  points: string[];
  note: string;
}

export const patientJourney: PatientJourneyStage[] = [
  {
    id: "01",
    slug: "first-consultation",

    title: "First Consultation",

    description:
      "Understand your concerns, medical history and individual healthcare needs.",

    heading: "Care begins",
    emphasis: "with listening.",

    content: [
      "The first consultation is an opportunity to discuss your symptoms, previous medical experiences and concerns in a comfortable clinical setting.",

      "Understanding your medical history and individual circumstances helps establish the foundation for further assessment and appropriate treatment planning.",
    ],

    image: images.patientCare.consultation,

    imageAlt:
      "Illustrative photograph of a doctor discussing medical concerns with a patient",

    points: [
      "Discussion of symptoms and concerns",
      "Review of previous medical records",
      "Assessment of relevant medical history",
      "Understanding individual expectations",
    ],

    note:
      "Bring previous investigation reports, prescriptions and relevant medical documents to your consultation.",
  },

  {
    id: "02",
    slug: "diagnosis-and-planning",

    title: "Diagnosis & Assessment",

    description:
      "Review relevant investigations and discuss the available treatment options.",

    heading: "Understanding",
    emphasis: "the condition.",

    content: [
      "Accurate clinical assessment is essential to understanding gastrointestinal, liver and pancreatic conditions.",

      "Depending on your clinical needs, further investigations may be recommended. The findings help guide discussions about available treatment options and their potential benefits and risks.",
    ],

    image: images.patientCare.diagnosis,

    imageAlt:
      "Illustrative photograph of a medical specialist reviewing diagnostic imaging",

    points: [
      "Review of diagnostic investigations",
      "Additional assessments where indicated",
      "Discussion of available treatment options",
      "Individualised clinical recommendations",
    ],

    note:
      "Not every condition requires surgery. Treatment recommendations depend on individual clinical findings.",
  },

  {
    id: "03",
    slug: "personalised-treatment",

    title: "Personalised Treatment",

    description:
      "Develop a treatment plan based on your condition and informed preferences.",

    heading: "Treatment shaped",
    emphasis: "around you.",

    content: [
      "Treatment planning considers the nature of your condition, overall health, available alternatives and individual preferences.",

      "Where a surgical procedure is appropriate, the proposed approach, preparation requirements and potential risks should be discussed before proceeding.",
    ],

    image: images.patientCare.treatment,

    imageAlt:
      "Illustrative photograph of a prepared modern surgical environment",

    points: [
      "Individualised treatment planning",
      "Discussion of benefits and risks",
      "Preoperative assessment when required",
      "Procedure-specific preparation guidance",
    ],

    note:
      "Patients are encouraged to ask questions and participate in decisions about their treatment.",
  },

  {
    id: "04",
    slug: "recovery-and-follow-up",

    title: "Recovery & Follow-up",

    description:
      "Receive appropriate recovery guidance and planned follow-up care.",

    heading: "Care continues",
    emphasis: "beyond treatment.",

    content: [
      "Recovery is an individual process. The support required depends on the treatment undertaken, your general health and your postoperative progress.",

      "Follow-up consultations provide an opportunity to review recovery, discuss concerns and determine whether further assessment or ongoing care is needed.",
    ],

    image: images.patientCare.recovery,

    imageAlt:
      "Illustrative photograph of a doctor providing follow-up guidance to a recovering patient",

    points: [
      "Individualised recovery instructions",
      "Nutritional guidance where appropriate",
      "Monitoring of recovery progress",
      "Planned follow-up consultations",
    ],

    note:
      "Always follow the recovery instructions provided by your treating medical team.",
  },
];