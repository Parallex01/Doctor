import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import Button from "@/components/ui/Button";

import AnatomyIllustration from "@/components/medical/AnatomyIllustration";

import SpecialtyOverview from "@/sections/specialties/SpecialtyOverview";
import ConditionsTreated from "@/sections/specialties/ConditionsTreated";
import SpecialtyFAQ from "@/sections/specialties/SpecialtyFAQ";

import PageCTA from "@/components/shared/PageCTA";

import { specialties } from "@/data/specialties";

export const dynamicParams = false;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return specialties.map((specialty) => ({
    slug: specialty.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const specialty = specialties.find(
    (item) => item.slug === slug
  );

  if (!specialty) {
    return {
      title: "Specialty Not Found",
    };
  }

  return {
    title: specialty.name,
    description: specialty.description,
  };
}

export default async function SpecialtyPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const specialty = specialties.find(
    (item) => item.slug === slug
  );

  if (!specialty) {
    notFound();
  }

  const relatedSpecialties = specialties.filter(
    (item) => item.slug !== specialty.slug
  );

  return (
    <>

      {/* Specialty Hero */}

      <section className="overflow-hidden bg-charcoal pb-20 pt-36 text-ivory md:pb-28 md:pt-44">

        <Container>

          <Link
            href="/specialties"
            className="mb-12 inline-flex items-center gap-3 text-sm text-white/65 transition-colors hover:text-white"
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.4}
            />

            All Specialties
          </Link>

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

            <TextReveal>

              <span className="eyebrow text-[#b9c4ad]">
                {specialty.shortName}
              </span>

              <h1 className="mt-8 font-serif text-[clamp(52px,6vw,100px)] leading-[0.95]">
                {specialty.name}
              </h1>

              <div className="my-9 h-px w-20 bg-white/30" />

              <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                {specialty.description}
              </p>

              <div className="mt-9">
                <Button
                  href="/appointment"
                  variant="light"
                >
                  Request a Consultation
                </Button>
              </div>

            </TextReveal>

            <AnatomyIllustration
              specialty={specialty}
            />

          </div>

        </Container>

      </section>

      {/* Clinical Overview */}

      <SpecialtyOverview
        specialty={specialty}
      />

      {/* Conditions and Symptoms */}

      <ConditionsTreated
        specialty={specialty}
      />

      {/* Frequently Asked Questions */}

      <SpecialtyFAQ
        specialty={specialty}
      />

      {/* Related Specialties */}

      <section className="section-padding border-t border-olive/20 bg-cream">

        <Container>

          <TextReveal className="mb-14">

            <span className="eyebrow text-olive">
              Further Exploration
            </span>

            <h2 className="display-heading mt-7">
              Related specialties.
            </h2>

          </TextReveal>

          <div className="grid border-t border-olive/25 lg:grid-cols-3">

            {relatedSpecialties.map((item) => (
              <TextReveal
                key={item.id}
                className="border-b border-olive/25 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >

                <Link
                  href={`/specialties/${item.slug}`}
                  className="group block h-full px-0 py-10 transition-colors hover:bg-olive/5 lg:px-8"
                >

                  <div className="flex items-center justify-between">

                    <span className="text-xs uppercase tracking-widest text-muted">
                      {item.shortName}
                    </span>

                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.3}
                      className="text-olive transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </div>

                  <h3 className="mt-7 font-serif text-4xl text-charcoal">
                    {item.name}
                  </h3>

                  <p className="mt-5 text-sm text-muted">
                    {item.description}
                  </p>

                </Link>

              </TextReveal>
            ))}

          </div>

        </Container>

      </section>

      <PageCTA
        title="Discuss the next step in your care."
        description="An individual consultation can help clarify your condition, available investigations and treatment considerations."
      />

    </>
  );
}