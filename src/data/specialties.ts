import type { Specialty } from "@/types/specialty";
import { images } from "@/data/images";

export const specialties: Specialty[] = [
  {
    id: "01",
    slug: "gastrointestinal-surgery",
    name: "Gastrointestinal Surgery",
    shortName: "Digestive Health",

    description:
      "Assessment and surgical management of conditions affecting the digestive system.",

    image: images.specialties.gastroenterology,
    anatomy: images.anatomy.stomach,

    overview:
      "Gastrointestinal surgery focuses on conditions affecting the stomach, small intestine, colon and other parts of the digestive tract. Treatment planning begins with a detailed understanding of the underlying condition and its impact on everyday life.",

    approach:
      "A personalised approach considers medical history, diagnostic findings, nutritional health and the patient's individual circumstances before determining whether surgical intervention is appropriate.",

    conditions: [
      "Stomach disorders",
      "Intestinal conditions",
      "Gastrointestinal tumours",
      "Bowel obstruction",
      "Selected colorectal conditions",
    ],

    symptoms: [
      "Persistent abdominal discomfort",
      "Unexplained changes in bowel habits",
      "Difficulty swallowing",
      "Persistent digestive symptoms",
      "Unexplained weight loss",
    ],

    faqs: [
      {
        question: "Does every gastrointestinal condition require surgery?",
        answer:
          "No. Many gastrointestinal conditions can be managed without surgery. Treatment depends on the diagnosis, severity and individual clinical findings.",
      },
      {
        question: "What should I bring to my first consultation?",
        answer:
          "Bring previous medical reports, imaging results, prescriptions and a list of your current medications.",
      },
      {
        question: "Is minimally invasive surgery always possible?",
        answer:
          "The suitability of minimally invasive surgery depends on the condition, previous procedures and overall health.",
      },
    ],
  },

  {
    id: "02",
    slug: "liver-surgery",
    name: "Liver & Hepatobiliary Surgery",
    shortName: "Liver Care",

    description:
      "Specialised evaluation and surgical treatment planning for liver, gallbladder and biliary conditions.",

    image: images.specialties.hepatology,
    anatomy: images.anatomy.liver,

    overview:
      "Hepatobiliary surgery addresses conditions affecting the liver, gallbladder and bile ducts. These conditions may require detailed imaging, laboratory investigations and multidisciplinary assessment.",

    approach:
      "Treatment planning considers liver function, the nature and location of the condition, associated medical concerns and the potential benefits and risks of intervention.",

    conditions: [
      "Liver tumours",
      "Gallbladder disorders",
      "Biliary conditions",
      "Selected liver cysts",
      "Bile duct obstruction",
    ],

    symptoms: [
      "Persistent upper abdominal discomfort",
      "Yellowing of the skin or eyes",
      "Unexplained loss of appetite",
      "Abdominal swelling",
      "Persistent nausea",
    ],

    faqs: [
      {
        question: "Do all liver lesions require surgery?",
        answer:
          "No. Some liver lesions require monitoring rather than intervention. Appropriate management depends on imaging, clinical findings and the nature of the lesion.",
      },
      {
        question: "How are hepatobiliary conditions evaluated?",
        answer:
          "Evaluation may include blood tests, ultrasound, CT or MRI imaging, depending on the suspected condition.",
      },
      {
        question: "Can the liver regenerate after surgery?",
        answer:
          "The liver has regenerative capacity, but recovery depends on the amount of healthy liver remaining, existing liver disease and other individual factors.",
      },
    ],
  },

  {
    id: "03",
    slug: "pancreatic-surgery",
    name: "Pancreatic Surgery",
    shortName: "Pancreatic Care",

    description:
      "Individualised surgical assessment for complex pancreatic conditions.",

    image: images.specialties.pancreatic,
    anatomy: images.anatomy.pancreas,

    overview:
      "Pancreatic surgery involves the assessment and management of selected conditions affecting the pancreas, an organ involved in digestion and blood glucose regulation.",

    approach:
      "Careful diagnostic evaluation, nutritional assessment and multidisciplinary discussion help determine the most appropriate treatment pathway.",

    conditions: [
      "Pancreatic cysts",
      "Pancreatic tumours",
      "Selected pancreatic disorders",
      "Complications of chronic pancreatitis",
    ],

    symptoms: [
      "Persistent upper abdominal pain",
      "Pain extending towards the back",
      "Unexplained weight loss",
      "Jaundice",
      "Persistent digestive difficulties",
    ],

    faqs: [
      {
        question: "Do pancreatic cysts always need treatment?",
        answer:
          "No. Some pancreatic cysts can be monitored, while others require further evaluation or intervention depending on their characteristics.",
      },
      {
        question: "How is pancreatic surgery planned?",
        answer:
          "Planning may involve specialised imaging, laboratory investigations and assessment of nutritional and general health.",
      },
      {
        question: "How long does recovery take?",
        answer:
          "Recovery varies considerably depending on the procedure, underlying condition and individual health.",
      },
    ],
  },

  {
    id: "04",
    slug: "gi-oncology",
    name: "Gastrointestinal Oncology",
    shortName: "GI Oncology",

    description:
      "Multidisciplinary treatment planning for cancers of the digestive system.",

    image: images.specialties.oncology,
    anatomy: images.anatomy.intestine,

    overview:
      "Gastrointestinal oncology focuses on cancers affecting the digestive tract and associated organs. Management may involve surgery, systemic treatment, radiotherapy or a combination of approaches.",

    approach:
      "Treatment decisions depend on the type and stage of cancer, diagnostic findings, general health and the recommendations of the multidisciplinary care team.",

    conditions: [
      "Colorectal cancer",
      "Gastric cancer",
      "Selected liver cancers",
      "Pancreatic cancer",
      "Digestive system tumours",
    ],

    symptoms: [
      "Unexplained weight loss",
      "Persistent changes in bowel habits",
      "Blood in the stool",
      "Persistent abdominal discomfort",
      "Unexplained fatigue",
    ],

    faqs: [
      {
        question: "Is surgery the only treatment for gastrointestinal cancer?",
        answer:
          "No. Treatment may involve surgery, chemotherapy, radiotherapy or other approaches depending on the diagnosis and stage.",
      },
      {
        question: "What is multidisciplinary cancer care?",
        answer:
          "It involves collaboration between specialists from different medical disciplines to develop an appropriate treatment plan.",
      },
      {
        question: "Can I seek a second opinion?",
        answer:
          "Yes. A second opinion can help patients understand their diagnosis and available treatment options before making decisions.",
      },
    ],
  },
];