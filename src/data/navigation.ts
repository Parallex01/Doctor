export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
}

export const navigation: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Specialties",
    href: "/specialties",
    children: [
      {
        label: "All Specialties",
        href: "/specialties",
      },
      {
        label: "Gastrointestinal Surgery",
        href: "/specialties/gastrointestinal-surgery",
      },
      {
        label: "Liver Surgery",
        href: "/specialties/liver-surgery",
      },
      {
        label: "Pancreatic Surgery",
        href: "/specialties/pancreatic-surgery",
      },
      {
        label: "GI Oncology",
        href: "/specialties/gi-oncology",
      },
    ],
  },
  {
    label: "Treatments",
    href: "/treatments",
    children: [
      {
        label: "All Treatments",
        href: "/treatments",
      },
      {
        label: "Liver Surgery",
        href: "/treatments/liver-surgery",
      },
      {
        label: "Pancreatic Surgery",
        href: "/treatments/pancreatic-surgery",
      },
      {
        label: "Laparoscopic Surgery",
        href: "/treatments/laparoscopic-surgery",
      },
      {
        label: "Endoscopy",
        href: "/treatments/endoscopy",
      },
    ],
  },
  {
    label: "Patient Care",
    href: "/patient-journey",
    children: [
      {
        label: "Patient Journey",
        href: "/patient-journey",
      },
      {
        label: "Patient Resources",
        href: "/patient-resources",
      },
      {
        label: "Our Clinic",
        href: "/clinic",
      },
      {
        label: "Frequently Asked Questions",
        href: "/faq",
      },
    ],
  },
  {
    label: "Research",
    href: "/research",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

const explore: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About the Doctor",
    href: "/about",
  },
  {
    label: "Our Clinic",
    href: "/clinic",
  },
  {
    label: "Patient Journey",
    href: "/patient-journey",
  },
  {
    label: "Research",
    href: "/research",
  },
  {
    label: "Health Articles",
    href: "/articles",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const footerNavigation = {
  explore,

  quickLinks: explore,

  specialties: [
    {
      label: "Gastrointestinal Surgery",
      href: "/specialties/gastrointestinal-surgery",
    },
    {
      label: "Liver Surgery",
      href: "/specialties/liver-surgery",
    },
    {
      label: "Pancreatic Surgery",
      href: "/specialties/pancreatic-surgery",
    },
    {
      label: "GI Oncology",
      href: "/specialties/gi-oncology",
    },
  ],

  treatments: [
    {
      label: "Liver Surgery",
      href: "/treatments/liver-surgery",
    },
    {
      label: "Pancreatic Surgery",
      href: "/treatments/pancreatic-surgery",
    },
    {
      label: "Laparoscopic Surgery",
      href: "/treatments/laparoscopic-surgery",
    },
    {
      label: "Endoscopy",
      href: "/treatments/endoscopy",
    },
  ],

  patientCare: [
    {
      label: "Book an Appointment",
      href: "/appointment",
    },
    {
      label: "Patient Journey",
      href: "/patient-journey",
    },
    {
      label: "Patient Resources",
      href: "/patient-resources",
    },
    {
      label: "FAQs",
      href: "/faq",
    },
  ],

  legal: [
    {
      label: "Privacy Policy",
      href: "/privacy",
    },
    {
      label: "Terms of Use",
      href: "/terms",
    },
    {
      label: "Medical Disclaimer",
      href: "/disclaimer",
    },
  ],
};