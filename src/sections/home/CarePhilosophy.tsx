import { HeartHandshake, ShieldCheck, MessagesSquare } from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

const principles = [
  {
    icon: HeartHandshake,
    title: "Patient-centred care",
    description:
      "Your individual concerns and preferences guide the treatment conversation.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-informed decisions",
    description:
      "Treatment options are considered according to clinical evidence and individual needs.",
  },
  {
    icon: MessagesSquare,
    title: "Clear communication",
    description:
      "Understand your condition, available options and the next steps in your care.",
  },
];

export default function CarePhilosophy() {
  return (
    <section className="section-padding bg-olive-dark text-ivory">
      <Container>
        <TextReveal className="mx-auto max-w-5xl text-center">
          <span className="eyebrow mb-9 text-white/60">
            Our philosophy
          </span>

          <h2 className="font-serif text-[clamp(46px,6.5vw,100px)] leading-[1.03]">
            Behind every diagnosis
            <br className="hidden md:block" />

            is a person.
            <br />

            <em className="text-[#b9c4ad]">
              Not just a condition.
            </em>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm text-white/65">
            Healthcare begins with listening, understanding
            and respecting the person receiving it.
          </p>
        </TextReveal>

        <div className="mt-20 grid gap-10 border-t border-white/20 pt-12 md:grid-cols-3">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <TextReveal key={principle.title}>
                <Icon
                  size={33}
                  strokeWidth={1.1}
                  className="mb-6 text-[#b9c4ad]"
                />

                <h3 className="font-serif text-3xl">
                  {principle.title}
                </h3>

                <p className="mt-4 text-sm text-white/60">
                  {principle.description}
                </p>
              </TextReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}