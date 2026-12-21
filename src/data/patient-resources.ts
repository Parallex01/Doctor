import type { Resource } from "@/types/resource";
import { images } from "@/data/images";

export const patientResources: Resource[] = [
  {
    id: "01",
    slug: "consultation-guide",
    title: "Preparing for Your Consultation",
    category: "Before Your Visit",

    description:
      "A practical guide to preparing for your first consultation and making the most of your time with your doctor.",

    image: images.patientCare.consultation,

    imageAlt:
      "Illustrative medical consultation in a private clinic",

    introduction:
      "Preparing for your consultation can help you communicate your concerns clearly, understand your healthcare options and participate in decisions about your care.",

    sections: [
      {
        id: "before-your-visit",
        title: "Before your visit",

        paragraphs: [
          "Take some time to organise your medical information and consider the concerns you would like to discuss during your appointment.",

          "Having relevant information available may help your doctor understand your medical history and determine whether further assessment is needed.",
        ],

        points: [
          "Write down your current symptoms.",
          "Note when your symptoms first appeared.",
          "Prepare a list of current medications.",
          "Collect previous investigation reports.",
          "Record any known allergies.",
        ],
      },

      {
        id: "documents",
        title: "Documents to bring",

        paragraphs: [
          "Bring relevant medical records and investigation reports, particularly those related to your current healthcare concerns.",
        ],

        points: [
          "Previous prescriptions",
          "Blood investigation reports",
          "Relevant CT, MRI or ultrasound reports",
          "Previous discharge summaries",
          "Details of previous surgical procedures",
          "Identification and insurance information, if applicable",
        ],
      },

      {
        id: "during-consultation",
        title: "During your consultation",

        paragraphs: [
          "Your consultation is an opportunity to discuss your concerns, medical history and expectations.",

          "Ask questions whenever you need clarification. You may also wish to take notes or bring a trusted companion if appropriate.",
        ],
      },

      {
        id: "questions",
        title: "Questions you may wish to ask",

        paragraphs: [
          "Understanding your condition and available options is an important part of informed healthcare decisions.",
        ],

        points: [
          "What could be causing my symptoms?",
          "Are further investigations required?",
          "What treatment options are available?",
          "What are the potential benefits and risks?",
          "When should I arrange a follow-up?",
        ],
      },
    ],

    checklist: [
      "Organise previous medical reports",
      "Prepare a current medication list",
      "Record symptoms and concerns",
      "Write down questions for the doctor",
      "Confirm appointment arrangements",
    ],

    importantNote:
      "This guide provides general preparation information. Contact your healthcare provider for instructions specific to your appointment.",
  },

  {
    id: "02",
    slug: "surgery-preparation",
    title: "Preparing for a Surgical Procedure",
    category: "Treatment Preparation",

    description:
      "Understand the conversations, assessments and practical arrangements that may be involved before a planned surgical procedure.",

    image: images.patientCare.treatment,

    imageAlt:
      "Illustrative photograph of a prepared surgical environment",

    introduction:
      "Preparation for surgery depends on the procedure, your medical history and your treating team's recommendations. Understanding the process can help you prepare for your individual treatment pathway.",

    sections: [
      {
        id: "understanding-procedure",
        title: "Understanding your procedure",

        paragraphs: [
          "Discuss the proposed procedure with your surgical team, including its purpose, available alternatives, potential benefits and possible complications.",

          "Make sure you have an opportunity to ask questions before making a treatment decision.",
        ],
      },

      {
        id: "preoperative-assessment",
        title: "Preoperative assessment",

        paragraphs: [
          "Depending on the procedure and your medical history, your treating team may recommend investigations or additional clinical assessments before surgery.",
        ],

        points: [
          "Review of medical history",
          "Medication assessment",
          "Relevant laboratory investigations",
          "Anaesthesia assessment",
          "Additional investigations where indicated",
        ],
      },

      {
        id: "medications",
        title: "Medications and preparation",

        paragraphs: [
          "Provide your healthcare team with a complete list of medications, supplements and known allergies.",

          "Do not independently stop, start or change prescribed medications. Follow the specific medication and fasting instructions provided by your treating team.",
        ],
      },

      {
        id: "practical-arrangements",
        title: "Practical arrangements",

        paragraphs: [
          "Discuss admission arrangements and the anticipated recovery requirements with your healthcare provider.",
        ],

        points: [
          "Confirm admission instructions.",
          "Arrange transportation where necessary.",
          "Discuss support requirements after discharge.",
          "Organise relevant medical documents.",
          "Clarify financial and insurance arrangements.",
        ],
      },
    ],

    checklist: [
      "Discuss the proposed procedure",
      "Complete requested assessments",
      "Confirm medication instructions",
      "Confirm fasting instructions",
      "Arrange transportation and support",
      "Prepare admission documents",
    ],

    importantNote:
      "Always follow your surgical and anaesthesia team's specific instructions. Preparation requirements differ between procedures and patients.",
  },

  {
    id: "03",
    slug: "recovery-guide",
    title: "Understanding Surgical Recovery",
    category: "Recovery & Follow-up",

    description:
      "General information to help you prepare for recovery, discharge instructions and continued medical care.",

    image: images.patientCare.recovery,

    imageAlt:
      "Illustrative photograph of a patient receiving recovery guidance",

    introduction:
      "Recovery is an individual process influenced by the procedure undertaken, your general health and your postoperative progress. Your treating team will provide guidance appropriate to your circumstances.",

    sections: [
      {
        id: "discharge",
        title: "Preparing for discharge",

        paragraphs: [
          "Before leaving the healthcare facility, ensure that you understand the instructions provided by your treating team.",
        ],

        points: [
          "Medication instructions",
          "Wound care guidance",
          "Dietary recommendations",
          "Activity restrictions",
          "Follow-up arrangements",
          "Emergency contact instructions",
        ],
      },

      {
        id: "recovery-at-home",
        title: "Recovery at home",

        paragraphs: [
          "Follow your individual discharge instructions and discuss any uncertainties with your healthcare provider.",

          "Recommendations concerning physical activity, nutrition and return to normal routines vary according to the procedure and individual recovery.",
        ],
      },

      {
        id: "follow-up",
        title: "Follow-up consultations",

        paragraphs: [
          "Follow-up appointments provide an opportunity to assess recovery, review relevant findings and discuss ongoing healthcare requirements.",
        ],

        points: [
          "Attend recommended follow-up appointments.",
          "Discuss new or persistent symptoms.",
          "Bring relevant reports and medication details.",
          "Clarify any ongoing activity restrictions.",
        ],
      },

      {
        id: "medical-attention",
        title: "When to seek medical attention",

        paragraphs: [
          "Ask your treating team which symptoms require urgent assessment and how to contact them.",

          "Seek emergency medical assistance for severe breathing difficulty, chest pain, collapse, uncontrolled bleeding or other potentially life-threatening symptoms.",
        ],
      },
    ],

    checklist: [
      "Understand discharge instructions",
      "Confirm medication arrangements",
      "Review wound care guidance",
      "Arrange support at home",
      "Confirm follow-up appointments",
      "Keep emergency contact information accessible",
    ],

    importantNote:
      "This resource does not replace individual postoperative instructions or medical assessment. Contact your treating team if you have concerns about your recovery.",
  },
];