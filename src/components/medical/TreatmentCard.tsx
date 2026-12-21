"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Treatment } from "@/types/treatment";

export default function TreatmentCard({
  treatment,
}: {
  treatment: Treatment;
}) {
  const [imageFailed, setImageFailed] =
    useState(false);

  return (
    <article className="group h-full border-b border-olive/25 pb-8">

      <Link
        href={`/treatments/${treatment.slug}`}
        className="relative block aspect-[5/4] overflow-hidden bg-[#dfe2d8]"
        aria-label={`Explore ${treatment.name}`}
      >

        {!imageFailed && treatment.image ? (
          <img
            src={treatment.image}
            alt={`Illustrative photograph of ${treatment.name}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8">
            <span className="font-serif text-5xl text-olive">
              {treatment.name}
            </span>
          </div>
        )}

        <div className="absolute bottom-0 right-0 flex h-14 w-14 items-center justify-center bg-ivory text-charcoal transition-colors duration-300 group-hover:bg-olive group-hover:text-ivory">

          <ArrowUpRight
            size={24}
            strokeWidth={1.3}
          />

        </div>

      </Link>

      <div className="pt-7">

        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-olive">
          {treatment.category}
        </p>

        <Link
          href={`/treatments/${treatment.slug}`}
          className="mt-4 block"
        >
          <h3 className="font-serif text-[36px] leading-[1.05] text-charcoal transition-colors group-hover:text-olive md:text-[42px]">
            {treatment.name}
          </h3>
        </Link>

        <p className="mt-5 text-[15px] leading-relaxed text-muted">
          {treatment.description}
        </p>

        <Link
          href={`/treatments/${treatment.slug}`}
          className="mt-7 inline-flex items-center gap-5 border-b border-olive/50 pb-2 text-sm font-medium text-olive"
        >
          Explore Procedure

          <ArrowUpRight
            size={17}
            strokeWidth={1.3}
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />

        </Link>

      </div>

    </article>
  );
}