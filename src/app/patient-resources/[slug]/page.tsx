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

import PreparationGuides from "@/sections/patient-resources/PreparationGuides";

import PageCTA from "@/components/shared/PageCTA";

import PrintResourceButton from "@/components/medical/PrintResourceButton";

import { patientResources } from "@/data/patient-resources";

export const dynamicParams = false;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return patientResources.map((resource) => ({
    slug: resource.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const resource = patientResources.find(
    (item) => item.slug === slug
  );

  if (!resource) {
    return {
      title: "Resource Not Found",
    };
  }

  return {
    title: resource.title,
    description: resource.description,
  };
}

export default async function ResourcePage({
  params,
}: PageProps) {
  const { slug } = await params;

  const resource = patientResources.find(
    (item) => item.slug === slug
  );

  if (!resource) {
    notFound();
  }

  const relatedResources =
    patientResources.filter(
      (item) => item.slug !== resource.slug
    );

  return (
    <>

      {/* Resource introduction */}

      <section className="resource-print-content bg-ivory pb-16 pt-36 md:pb-24 md:pt-44">

        <Container>

          <Link
            href="/patient-resources"
            className="print-hidden mb-12 inline-flex items-center gap-3 text-sm text-olive"
          >

            <ArrowLeft
              size={18}
              strokeWidth={1.3}
            />

            All Patient Resources

          </Link>

          <TextReveal>

            <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_0.6fr]">

              <div>

                <span className="eyebrow text-olive">

                  {resource.category}

                </span>

                <h1 className="mt-8 max-w-5xl font-serif text-[clamp(54px,6.8vw,108px)] leading-[0.98] tracking-[-0.03em]">

                  {resource.title}

                </h1>

              </div>

              <div className="print-hidden lg:justify-self-end">

                <PrintResourceButton />

              </div>

            </div>

            <p className="mt-9 max-w-3xl text-base leading-relaxed text-muted md:text-xl">

              {resource.description}

            </p>

          </TextReveal>

          <ImageReveal className="resource-print-image mt-14 aspect-[4/3] bg-[#dfe2d8] md:aspect-[2.4/1]">

            <img
              src={resource.image}
              alt={resource.imageAlt}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />

          </ImageReveal>

        </Container>

      </section>

      {/* Main editorial article */}

      <section className="resource-print-content section-padding border-t border-olive/20 bg-ivory">

        <Container>

          <div className="grid items-start gap-14 lg:grid-cols-[0.32fr_0.68fr] lg:gap-24">

            {/* Sticky table of contents */}

            <aside className="print-hidden lg:sticky lg:top-36">

              <h2 className="font-serif text-3xl">

                In this guide

              </h2>

              <nav
                aria-label="Resource table of contents"
                className="mt-7 border-t border-olive/25"
              >

                {resource.sections.map((section) => (

                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block border-b border-olive/20 py-4 text-sm leading-relaxed text-muted transition-colors hover:text-olive"
                  >

                    {section.title}

                  </a>

                ))}

                <a
                  href="#preparation-checklist"
                  className="block border-b border-olive/20 py-4 text-sm text-olive"
                >

                  Preparation Checklist

                </a>

              </nav>

              <div className="mt-8">

                <PrintResourceButton />

              </div>

            </aside>

            {/* Article content */}

            <article className="min-w-0">

              <p className="font-serif text-[clamp(28px,3.3vw,44px)] leading-[1.35] text-charcoal">

                {resource.introduction}

              </p>

              <div className="mt-12 border-t border-olive/25">

                {resource.sections.map((section) => (

                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-32 border-b border-olive/20 py-12"
                  >

                    <TextReveal>

                      <h2 className="font-serif text-[clamp(34px,4vw,54px)] leading-tight">

                        {section.title}

                      </h2>

                      <div className="mt-7 space-y-5">

                        {section.paragraphs.map(
                          (paragraph) => (

                            <p
                              key={paragraph}
                              className="text-base leading-[1.9] text-muted md:text-[17px]"
                            >

                              {paragraph}

                            </p>

                          )
                        )}

                      </div>

                      {section.points && (

                        <ul className="mt-8 border-t border-olive/20">

                          {section.points.map(
                            (point) => (

                              <li
                                key={point}
                                className="flex items-start gap-5 border-b border-olive/20 py-4 text-base leading-relaxed text-charcoal"
                              >

                                <span className="mt-3 h-px w-5 shrink-0 bg-olive" />

                                {point}

                              </li>

                            )
                          )}

                        </ul>

                      )}

                    </TextReveal>

                  </section>

                ))}

              </div>

              <div className="mt-12 border-l-2 border-olive bg-[#e8e9e1] p-7 md:p-10">

                <h2 className="font-serif text-3xl text-olive">

                  Important information.

                </h2>

                <p className="mt-5 text-base leading-relaxed text-muted">

                  {resource.importantNote}

                </p>

              </div>

            </article>

          </div>

        </Container>

      </section>

      {/* Interactive resource checklist */}

      <div className="resource-print-content">

        <PreparationGuides
          items={resource.checklist}
          title="Your preparation checklist."
          description="Keep track of the practical arrangements relevant to this guide."
        />

      </div>

      {/* Related resources */}

      <div className="print-hidden">

        <section className="section-padding bg-ivory">

          <Container>

            <TextReveal className="mb-12">

              <span className="eyebrow text-olive">

                Continue Exploring

              </span>

              <h2 className="display-heading mt-7">

                Further reading.

              </h2>

            </TextReveal>

            <div className="grid border-t border-olive/25 md:grid-cols-2">

              {relatedResources.map((item) => (

                <Link
                  key={item.id}
                  href={`/patient-resources/${item.slug}`}
                  className="group block border-b border-olive/25 py-9 md:border-r md:px-9 md:last:border-r-0"
                >

                  <div className="flex items-center justify-between gap-5">

                    <span className="text-sm text-olive">

                      {item.category}

                    </span>

                    <ArrowUpRight
                      size={23}
                      strokeWidth={1.3}
                      className="shrink-0 text-olive transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />

                  </div>

                  <h3 className="mt-6 font-serif text-4xl leading-tight">

                    {item.title}

                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-muted">

                    {item.description}

                  </p>

                </Link>

              ))}

            </div>

          </Container>

        </section>

        <PageCTA
          title="Have questions about your care?"
          description="Arrange a consultation to discuss information relevant to your individual healthcare needs."
        />

      </div>

    </>
  );
}