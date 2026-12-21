import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import { doctor } from "@/data/doctor";

const principles = [
  {
    title: "Listen first.",
    description:
      "Understand the patient's concerns, medical history and expectations.",
  },
  {
    title: "Explain clearly.",
    description:
      "Discuss the diagnosis, available options and potential risks in understandable language.",
  },
  {
    title: "Plan individually.",
    description:
      "Consider the clinical circumstances and preferences of each patient.",
  },
  {
    title: "Support recovery.",
    description:
      "Emphasise follow-up care, recovery guidance and continued communication.",
  },
];

export default function TreatmentPhilosophy() {
  return (
    <section className="section-padding bg-charcoal text-ivory">
      <Container>

        <TextReveal className="mx-auto max-w-5xl text-center">

          <span className="eyebrow text-white/60">
            Treatment Philosophy
          </span>

          <blockquote className="mt-10 font-serif text-[clamp(36px,4.8vw,76px)] leading-[1.1]">
            “{doctor.philosophy}”
          </blockquote>

          <div className="mx-auto mt-10 h-px w-16 bg-[#b9c4ad]" />

          <p className="mt-6 font-serif text-2xl text-[#b9c4ad]">
            {doctor.name}
          </p>

        </TextReveal>

        <div className="mt-20 grid border-t border-white/20 md:grid-cols-2 lg:grid-cols-4">

          {principles.map((principle) => (
            <TextReveal
              key={principle.title}
              className="border-b border-white/15 px-0 py-9 md:px-6 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <h3 className="font-serif text-3xl text-[#b9c4ad]">
                {principle.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/65">
                {principle.description}
              </p>
            </TextReveal>
          ))}

        </div>

      </Container>
    </section>
  );
}