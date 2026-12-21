"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";

import type { Specialty } from "@/types/specialty";

interface SpecialtyCardProps {
  specialty: Specialty;
  index?: number;
}

export default function SpecialtyCard({
  specialty,
  index = 0,
}: SpecialtyCardProps) {
  const [imageFailed, setImageFailed] =
    useState(false);

  const reverse = index % 2 !== 0;

  return (
    <article className="grid items-center gap-10 border-b border-olive/20 py-14 first:pt-0 md:py-20 lg:grid-cols-2 lg:gap-24">

      <ImageReveal
        className={`group relative aspect-[5/4] overflow-hidden bg-cream ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Link
          href={`/specialties/${specialty.slug}`}
          className="block h-full w-full"
          aria-label={`Explore ${specialty.name}`}
        >
          {!imageFailed ? (
            <img
              src={specialty.image}
              alt={`Illustrative image of ${specialty.name}`}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[#d9ddd2] p-10">
              <span className="font-serif text-5xl text-olive md:text-7xl">
                {specialty.shortName}
              </span>
            </div>
          )}
        </Link>
      </ImageReveal>

      <TextReveal
        className={
          reverse ? "lg:order-1" : ""
        }
      >
        <div className="flex items-center gap-4 text-[12px] uppercase tracking-[0.15em] text-olive">
          <span>{specialty.id}</span>

          <span className="h-px w-10 bg-olive/40" />

          <span>{specialty.shortName}</span>
        </div>

        <h2 className="mt-7 font-serif text-[clamp(40px,4vw,68px)] leading-[1.02]">
          {specialty.name}
        </h2>

        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
          {specialty.description}
        </p>

        <div className="mt-8 border-t border-olive/20">
          {specialty.conditions
            .slice(0, 3)
            .map((condition) => (
              <div
                key={condition}
                className="border-b border-olive/20 py-3 text-sm text-muted"
              >
                {condition}
              </div>
            ))}
        </div>

        <Link
          href={`/specialties/${specialty.slug}`}
          className="group mt-9 inline-flex items-center gap-8 border-b border-olive pb-3 text-sm font-medium text-olive"
        >
          Explore Specialty

          <ArrowUpRight
            size={19}
            strokeWidth={1.4}
            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </Link>
      </TextReveal>

    </article>
  );
}