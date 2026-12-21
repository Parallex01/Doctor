import type { Treatment } from "@/types/treatment";
import { images } from "@/data/images";

export const treatments: Treatment[] = [
  {
    id: "01",
    slug: "liver-surgery",
    name: "Liver Surgery",
    category: "Hepatobiliary",

    description:
      "Surgical evaluation and treatment planning for selected liver conditions.",

    image: images.treatments.liver,
    featured: true,

    overview:
      "Liver surgery involves the surgical management of selected conditions affecting the liver. Careful assessment of liver function, imaging findings and general health helps determine whether an operation is appropriate.",

    indications: [
      "Selected primary liver tumours",
      "Selected metastatic liver tumours",
      "Symptomatic liver cysts",
      "Certain benign liver lesions",
    ],

    procedure:
      "Depending on the diagnosis, surgery may involve removing a portion of the liver while preserving sufficient healthy liver tissue. The surgical approach is determined after individual clinical evaluation.",

    considerations: [
      "Underlying liver function",
      "Location and extent of the condition",
      "Amount of healthy liver remaining",
      "General health and surgical fitness",
    ],

    journey: [
      {
        title: "Clinical evaluation",
        description:
          "Review of medical history, previous investigations and current concerns.",
      },
      {
        title: "Diagnostic assessment",
        description:
          "Appropriate imaging and laboratory investigations to understand the condition.",
      },
      {
        title: "Treatment planning",
        description:
          "Discussion of available options, expected benefits and potential risks.",
      },
      {
        title: "Recovery and follow-up",
        description:
          "Individualised monitoring and postoperative care where surgery is undertaken.",
      },
    ],

    recovery:
      "Recovery following liver surgery varies depending on the extent of surgery, liver function and overall health. Follow-up appointments and appropriate monitoring form an important part of postoperative care.",

    recoveryPoints: [
      "Individualised nutritional guidance",
      "Gradual return to daily activities",
      "Monitoring of liver function",
      "Scheduled postoperative consultations",
    ],

    faqs: [
      {
        question: "Does every liver tumour require surgery?",
        answer:
          "No. Treatment depends on the type, location and extent of the tumour, liver function and other clinical considerations.",
      },
      {
        question: "Can liver surgery be performed laparoscopically?",
        answer:
          "Minimally invasive approaches may be appropriate in selected cases. Suitability depends on the condition and individual surgical assessment.",
      },
      {
        question: "How long does recovery take?",
        answer:
          "Recovery varies between patients and procedures. Your treating team can provide guidance based on your individual circumstances.",
      },
    ],
  },

  {
    id: "02",
    slug: "pancreatic-surgery",
    name: "Pancreatic Surgery",
    category: "HPB Surgery",

    description:
      "Personalised assessment and management of complex pancreatic disorders.",

    image: images.treatments.pancreas,
    featured: true,

    overview:
      "Pancreatic surgery addresses selected conditions affecting the pancreas. Treatment planning requires careful evaluation because of the pancreas's role in digestion and blood glucose regulation.",

    indications: [
      "Selected pancreatic tumours",
      "Certain pancreatic cysts",
      "Complications of chronic pancreatitis",
      "Selected pancreatic abnormalities",
    ],

    procedure:
      "The type of pancreatic operation depends on the location and nature of the condition. Selected procedures may involve removal of part of the pancreas and, where necessary, adjacent structures.",

    considerations: [
      "Location of the pancreatic condition",
      "Nutritional status",
      "Blood glucose regulation",
      "Individual surgical risks",
    ],

    journey: [
      {
        title: "Initial consultation",
        description:
          "Review of symptoms, medical history and previous investigations.",
      },
      {
        title: "Specialised investigations",
        description:
          "Further assessment through appropriate imaging and clinical tests.",
      },
      {
        title: "Multidisciplinary planning",
        description:
          "Discussion of surgical and non-surgical treatment options.",
      },
      {
        title: "Continued care",
        description:
          "Post-treatment monitoring, nutritional support and follow-up.",
      },
    ],

    recovery:
      "Recovery after pancreatic surgery may involve nutritional support, monitoring of digestive function and assessment of blood glucose levels. Requirements vary according to the procedure and individual health.",

    recoveryPoints: [
      "Nutritional assessment",
      "Digestive function monitoring",
      "Blood glucose monitoring when indicated",
      "Regular follow-up consultations",
    ],

    faqs: [
      {
        question: "Do all pancreatic cysts need surgery?",
        answer:
          "No. Some cysts can be monitored, while others require further investigation or intervention.",
      },
      {
        question: "Will pancreatic surgery affect digestion?",
        answer:
          "Some pancreatic procedures can affect digestive function. Your care team can assess whether additional nutritional or enzyme support is needed.",
      },
      {
        question: "Is pancreatic surgery suitable for every patient?",
        answer:
          "Suitability depends on the diagnosis, general health, expected benefits and potential risks.",
      },
    ],
  },

  {
    id: "03",
    slug: "laparoscopic-surgery",
    name: "Laparoscopic Surgery",
    category: "Minimally Invasive",

    description:
      "Minimally invasive surgical options where clinically appropriate.",

    image: images.treatments.laparoscopic,
    featured: true,

    overview:
      "Laparoscopic surgery uses small incisions and specialised instruments to perform selected surgical procedures. It may offer advantages over open surgery in appropriately selected patients.",

    indications: [
      "Selected gallbladder conditions",
      "Certain abdominal surgical conditions",
      "Selected hernias",
      "Selected gastrointestinal procedures",
    ],

    procedure:
      "A laparoscopic procedure generally involves the use of a small camera and specialised surgical instruments introduced through small incisions. The specific technique depends on the operation being performed.",

    considerations: [
      "Nature and complexity of the condition",
      "Previous abdominal operations",
      "Suitability for anaesthesia",
      "Potential need for open surgery",
    ],

    journey: [
      {
        title: "Surgical consultation",
        description:
          "Assessment of the condition and available treatment options.",
      },
      {
        title: "Preoperative assessment",
        description:
          "Evaluation of surgical fitness and procedure-specific requirements.",
      },
      {
        title: "Planned procedure",
        description:
          "The appropriate surgical approach is selected according to clinical findings.",
      },
      {
        title: "Postoperative care",
        description:
          "Recovery guidance, wound care and follow-up assessment.",
      },
    ],

    recovery:
      "Some laparoscopic procedures may allow a shorter recovery than comparable open operations. Actual recovery depends on the procedure, individual health and postoperative course.",

    recoveryPoints: [
      "Procedure-specific wound care",
      "Gradual mobilisation",
      "Individual activity recommendations",
      "Follow-up assessment",
    ],

    faqs: [
      {
        question: "Is laparoscopic surgery always preferable?",
        answer:
          "No. Open surgery may be more appropriate in certain circumstances. The approach should be selected according to clinical needs.",
      },
      {
        question: "Will there be scars?",
        answer:
          "Laparoscopic procedures generally involve smaller incisions, although scar appearance varies between patients and procedures.",
      },
      {
        question: "Can laparoscopic surgery become open surgery?",
        answer:
          "Yes. Conversion to open surgery may be necessary when required for patient safety or effective treatment.",
      },
    ],
  },

  {
    id: "04",
    slug: "endoscopy",
    name: "Endoscopic Procedures",
    category: "Digestive Health",

    description:
      "Evaluation of endoscopic options for selected digestive conditions.",

    image: images.treatments.endoscopy,
    featured: false,

    overview:
      "Endoscopic procedures allow clinicians to examine selected parts of the digestive system using specialised instruments. Some procedures may also support biopsy collection or therapeutic intervention.",

    indications: [
      "Persistent digestive symptoms",
      "Selected swallowing difficulties",
      "Investigation of gastrointestinal bleeding",
      "Assessment of selected digestive abnormalities",
    ],

    procedure:
      "An endoscopic procedure uses a specialised instrument with a camera to examine the relevant part of the digestive tract. Preparation, sedation and additional interventions depend on the procedure.",

    considerations: [
      "Purpose of the investigation",
      "Current medications",
      "Relevant medical conditions",
      "Procedure-specific preparation",
    ],

    journey: [
      {
        title: "Clinical consultation",
        description:
          "Discussion of symptoms and the need for further investigation.",
      },
      {
        title: "Preparation",
        description:
          "Individual instructions based on the planned procedure.",
      },
      {
        title: "Endoscopic examination",
        description:
          "Examination and additional interventions where clinically appropriate.",
      },
      {
        title: "Results and follow-up",
        description:
          "Review of findings and discussion of further management.",
      },
    ],

    recovery:
      "Recovery depends on the type of endoscopic procedure, sedation and any additional interventions performed. Patients should follow the instructions provided by their treating team.",

    recoveryPoints: [
      "Procedure-specific dietary guidance",
      "Sedation-related precautions",
      "Review of investigation findings",
      "Follow-up where required",
    ],

    faqs: [
      {
        question: "Is endoscopy a surgical procedure?",
        answer:
          "Many endoscopic procedures are diagnostic, while others involve therapeutic interventions. The exact nature depends on the planned procedure.",
      },
      {
        question: "Will sedation be required?",
        answer:
          "Sedation requirements vary depending on the procedure, individual health and clinical assessment.",
      },
      {
        question: "How should I prepare?",
        answer:
          "Preparation instructions vary. Follow the specific guidance provided by your treating team, including advice about medications and fasting.",
      },
    ],
  },
];