const BASE = "https://images.unsplash.com";

function photo(
  id: string,
  width = 1200,
  quality = 85
) {
  return `${BASE}/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export const images = {
  home: {
    heroBackground: photo(
      "photo-1519494026892-80bbd2d6fd0d",
      2400
    ),

    doctorHero: "/images/home/doctor-hero.png",

    doctorPortrait: "/images/home/doctor-hero.png",

    clinicIntro: photo(
      "photo-1538108149393-fbbd81895907",
      1800
    ),
  },

  about: {
    doctorOffice: photo("photo-1576091160399-112ba8d25d1d", 1600),

    doctorSurgery: photo(
      "photo-1551076805-e1869033e561",
      1600
    ),

    consultation: photo(
      "photo-1576091160399-112ba8d25d1d",
      1600
    ),
  },

  specialties: {
    hero: photo(
      "photo-1538108149393-fbbd81895907",
      1800
    ),

    gastroenterology: "/images/specialties/gastreonterology.webp",

    hepatology: "/images/specialties/hepatology.webp",

    pancreatic: "/images/specialties/pancreatic-surgery.webp",

    oncology: "/images/specialties/gi-oncology.webp",

    preventive: "/images/specialties/gastreonterology.webp",
  },

  anatomy: {
    liver: "/images/anatomy/liver.png",
    pancreas: "/images/anatomy/pancreas.png",
    stomach: "/images/anatomy/stomach.png",
    intestine: "/images/anatomy/intestine.webp",
    digestiveSystem: "/images/anatomy/stomach.png",
  },

  treatments: {
    hero: photo(
      "photo-1516549655169-df83a0774514",
      1800
    ),

    liver: "/images/treatments/liver-surgery.webp",
    pancreas: "/images/treatments/pancreas-surgery.webp",
    laparoscopic: "/images/treatments/laparoscopic-surgery.webp",
    endoscopy: "/images/treatments/endoscopy.webp",
    bariatric: "/images/treatments/laparoscopic-surgery.webp",
  },

  clinic: {
    reception: photo(
      "photo-1519494026892-80bbd2d6fd0d",
      1800
    ),

    waitingArea: photo("photo-1519494026892-80bbd2d6fd0d", 1800),

    consultationRoom: "/images/patient-care/consultation-room-v2.png",

    operationTheatre: photo(
      "photo-1551076805-e1869033e561",
      1600
    ),

    diagnosticRoom: photo("photo-1551076805-e1869033e561", 1600),

    exterior: photo("photo-1538108149393-fbbd81895907", 1800),
  },

  patientCare: {
    hero: photo(
      "photo-1576091160399-112ba8d25d1d",
      1800
    ),

    consultation:
      "/images/patient-care/consultation.webp",

    diagnosis:
      "/images/patient-care/diagnosis.webp",

    treatment:
      "/images/patient-care/treatment.webp",

    recovery:
      "/images/patient-care/recovery.webp",
  },

  research: {
    hero: photo(
      "photo-1532094349884-543bc11b234d",
      1800
    ),

    laboratory: "/images/patient-care/research-desk.png",

    conference: photo("photo-1576091160550-2173dba999ef", 1800),
  },

  contact: {
    hero: photo("photo-1519494026892-80bbd2d6fd0d", 1800),
  },

  articles: {
    digestiveHealth:
      "/images/patient-care/diagnosis.webp",

    liverHealth:
      "/images/anatomy/liver.jpg",

    recovery:
      "/images/patient-care/recovery.webp",
  },
};
