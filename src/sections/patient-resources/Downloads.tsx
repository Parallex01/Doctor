"use client";

import Link from "next/link";

import {
  Download,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import { patientResources } from "@/data/patient-resources";

import type { Resource } from "@/types/resource";

function downloadResource(resource: Resource) {
  const content = [
    "AAROGYA CLINIC",

    resource.title,

    "=".repeat(50),

    resource.introduction,

    ...resource.sections.flatMap((section) => [
      "",
      section.title.toUpperCase(),
      "",
      ...section.paragraphs,

      ...(section.points ?? []).map(
        (point) => `- ${point}`
      ),
    ]),

    "",
    "PREPARATION CHECKLIST",
    "",

    ...resource.checklist.map(
      (item) => `[ ] ${item}`
    ),

    "",
    "IMPORTANT INFORMATION",
    "",

    resource.importantNote,

    "",
    "General educational information.",
    "Not a substitute for individual medical advice.",
  ].join("\n");

  const blob = new Blob(
    ["\uFEFF", content],
    {
      type: "text/plain;charset=utf-8",
    }
  );

  const url = URL.createObjectURL(blob);

  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `${resource.slug}.txt`;

  document.body.appendChild(anchor);

  anchor.click();

  anchor.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

export default function Downloads() {
  return (
    <section
      id="downloads"
      className="section-padding scroll-mt-24 bg-ivory"
    >

      <Container>

        <div className="mb-14 grid items-end gap-8 lg:grid-cols-2">

          <TextReveal>

            <span className="eyebrow text-olive">

              Take Information With You

            </span>

            <h2 className="display-heading mt-7">

              Resources,

              <em className="block text-olive">

                at your fingertips.

              </em>

            </h2>

          </TextReveal>

          <TextReveal>

            <p className="max-w-lg text-base leading-relaxed text-muted">

              Save our patient guides for offline
              reading or print a copy to bring
              along to your consultation.

            </p>

          </TextReveal>

        </div>

        <div className="border-t border-olive/25">

          {patientResources.map((resource) => (

            <TextReveal key={resource.id}>

              <article className="flex flex-col gap-6 border-b border-olive/25 py-9 md:flex-row md:items-center md:justify-between">

                <div>

                  <span className="text-xs font-medium uppercase tracking-wider text-olive">

                    {resource.category}

                  </span>

                  <h3 className="mt-3 font-serif text-3xl md:text-4xl">

                    {resource.title}

                  </h3>

                  <span className="mt-3 block text-sm text-muted">

                    Text document · TXT

                  </span>

                </div>

                <div className="flex flex-wrap items-center gap-5">

                  <Link
                    href={`/patient-resources/${resource.slug}`}
                    className="inline-flex items-center gap-3 text-sm text-olive"
                  >

                    Read Online

                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.4}
                    />

                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      downloadResource(resource)
                    }
                    className="group inline-flex min-h-12 items-center gap-4 border border-olive/40 px-6 py-3 text-sm font-medium text-olive transition-colors duration-300 hover:bg-olive hover:text-white"
                  >

                    Download

                    <Download
                      size={18}
                      strokeWidth={1.4}
                      className="transition-transform group-hover:translate-y-0.5"
                    />

                  </button>

                </div>

              </article>

            </TextReveal>

          ))}

        </div>

      </Container>

    </section>
  );
}