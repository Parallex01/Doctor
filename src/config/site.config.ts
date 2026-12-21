const contact = {
  phone: "",
  phoneHref: "",
  email: "",
  whatsapp: "",
  address: "",
  city: "",
  country: "India",
  clinicHours: "Contact the clinic for consultation hours",
};

const designation = "Gastrointestinal & HPB Surgery";

export const siteConfig = {
  name: "Aarogya Clinic",

  shortName: "Aarogya",

  tagline: "Precision. Care. Human.",

  description:
    "A patient-centred approach to gastrointestinal, liver and pancreatic surgical care.",

  url: "",

  doctorName: "Dr. Arjun Rathore",

  designation,

  specialization: designation,

  contact,

  ...contact,

  appointmentUrl: "/appointment",

  contactUrl: "/contact",

  logo: "/images/branding/logo.svg",

  logoLight: "/images/branding/logo-light.svg",

  ogImage: "/images/home/doctor-hero.png",

  socialLinks: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },

  keywords: [
    "Aarogya Clinic",
    "Gastrointestinal Surgery",
    "HPB Surgery",
    "Liver Surgery",
    "Pancreatic Surgery",
    "Digestive Health",
    "Laparoscopic Surgery",
    "Surgical Consultation",
  ],
};

export type SiteConfig = typeof siteConfig;
