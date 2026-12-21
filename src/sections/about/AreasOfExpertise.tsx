import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import { specialties } from "@/data/specialties";

export default function AreasOfExpertise() {
  return (
    <section className="section-padding bg-cream">
      <Container>

        <TextReveal className="mb-14 max-w-3xl">
          <span className="eyebrow text-olive">
            Areas of Expertise
          </span>

          <h2 className="display-heading mt-7">
            Specialised care.
            <em className="block text-olive">
              Individual attention.
            </em>
          </h2>
        </TextReveal>

        <div className="border-t border-olive/25">

          {specialties.map((specialty) => (
            <TextReveal key={specialty.id}>
              <Link
                href={`/specialties/${specialty.slug}`}
                className="group grid items-center gap-5 border-b border-olive/25 py-8 transition-colors duration-500 hover:bg-olive/5 md:grid-cols-[1fr_1fr_40px] md:px-5 md:py-10"
              >

                <h3 className="font-serif text-3xl transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                  {specialty.name}
                </h3>

                <p className="max-w-lg text-sm text-muted md:text-base">
                  {specialty.description}
                </p>

                <ArrowUpRight
                  size={25}
                  strokeWidth={1.2}
                  className="text-olive transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </Link>
            </TextReveal>
          ))}

        </div>

      </Container>
    </section>
  );
}