import type { Metadata } from "next";

import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";
import Button from "@/components/ui/Button";

import TreatmentOverview from "@/sections/treatments/TreatmentOverview";
import ProcedureDetails from "@/sections/treatments/ProcedureDetails";
import TreatmentJourney from "@/sections/treatments/TreatmentJourney";
import RecoveryInformation from "@/sections/treatments/RecoveryInformation";
import TreatmentFAQ from "@/sections/treatments/TreatmentFAQ";

import PageCTA from "@/components/shared/PageCTA";

import { treatments } from "@/data/treatments";

export const dynamicParams = false;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return treatments.map((treatment) => ({
    slug: treatment.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const treatment = treatments.find(
    (item) => item.slug === slug
  );

  if (!treatment) {
    return {
      title: "Treatment Not Found",
    };
  }

  return {
    title: treatment.name,
    description: treatment.description,
  };
}

const sectionLinks = [
  {
    label: "Overview",
    href: "#overview",
  },
  {
    label: "Procedure",
    href: "#procedure",
  },
  {
    label: "Treatment Journey",
    href: "#journey",
  },
  {
    label: "Recovery",
    href: "#recovery",
  },
  {
    label: "FAQs",
    href: "#faq",
  },
];

export default async function TreatmentPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const treatment = treatments.find(
    (item) => item.slug === slug
  );

  if (!treatment) {
    notFound();
  }

  const relatedTreatments = treatments.filter(
    (item) => item.slug !== treatment.slug
  );

  return (
    <>

      {/* Treatment Hero */}

      <section className="overflow-hidden bg-charcoal pb-20 pt-36 text-ivory md:pb-28 md:pt-44">

        <Container>

          <Link
            href="/treatments"
            className="mb-12 inline-flex items-center gap-3 text-sm text-white/65 transition-colors hover:text-white"
          >

            <ArrowLeft
              size={18}
              strokeWidth={1.3}
            />

            All Treatments

          </Link>

          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-20">

            <TextReveal>

              <span className="eyebrow text-[#b9c4ad]">
                {treatment.category}
              </span>

              <h1 className="mt-8 font-serif text-[clamp(54px,6.5vw,106px)] leading-[0.95]">
                {treatment.name}
              </h1>

              <div className="my-9 h-px w-20 bg-white/25" />

              <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
                {treatment.description}
              </p>

              <div className="mt-10">

                <Button
                  href="/appointment"
                  variant="light"
                >
                  Request a Consultation
                </Button>

              </div>

            </TextReveal>

            <ImageReveal className="aspect-[5/4] overflow-hidden bg-[#303a32] lg:aspect-[4/5]">

              <img
                src={treatment.image}
                alt={`Illustrative photograph of ${treatment.name}`}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />

            </ImageReveal>

          </div>

        </Container>

      </section>

      {/* Internal Navigation */}

      <nav
        aria-label="Treatment page sections"
        className="border-b border-olive/20 bg-ivory"
      >

        <Container>

          <div className="flex overflow-x-auto">

            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative shrink-0 whitespace-nowrap px-6 py-6 text-sm font-medium text-muted transition-colors hover:text-olive md:px-8"
              >

                {link.label}

                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-olive transition-transform duration-300 group-hover:scale-x-100" />

              </a>
            ))}

          </div>

        </Container>

      </nav>

      {/* Treatment Information */}

      <TreatmentOverview
        treatment={treatment}
      />

      <ProcedureDetails
        treatment={treatment}
      />

      <TreatmentJourney
        treatment={treatment}
      />

      <RecoveryInformation
        treatment={treatment}
      />

      <TreatmentFAQ
        treatment={treatment}
      />

      {/* Related Treatments */}

      <section className="section-padding border-t border-olive/20 bg-ivory">

        <Container>

          <TextReveal className="mb-14">

            <span className="eyebrow text-olive">
              Further Exploration
            </span>

            <h2 className="display-heading mt-7">
              Other treatment options.
            </h2>

          </TextReveal>

          <div className="grid border-t border-olive/25 lg:grid-cols-3">

            {relatedTreatments.map((item) => (
              <TextReveal
                key={item.id}
                className="border-b border-olive/25 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >

                <Link
                  href={`/treatments/${item.slug}`}
                  className="group block h-full px-0 py-10 transition-colors duration-300 hover:bg-olive/5 lg:px-8"
                >

                  <div className="flex items-center justify-between gap-4">

                    <span className="text-xs uppercase tracking-widest text-muted">
                      {item.category}
                    </span>

                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.3}
                      className="shrink-0 text-olive transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </div>

                  <h3 className="mt-7 font-serif text-4xl">
                    {item.name}
                  </h3>

                  <p className="mt-5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>

                </Link>

              </TextReveal>
            ))}

          </div>

        </Container>

      </section>

      <PageCTA
        title="Make an informed decision."
        description="Discuss your concerns, understand the available treatment options and plan the next steps in your care."
      />

    </>
  );
}