"use client";

import { useState } from "react";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import type { Resource } from "@/types/resource";

export default function ResourceCard({
  resource,
}: {
  resource: Resource;
}) {
  const [imageFailed, setImageFailed] =
    useState(false);

  return (
    <article className="group border-b border-olive/25 py-10 md:py-14">

      <Link
        href={`/patient-resources/${resource.slug}`}
        className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] lg:gap-16"
      >

        <div className="relative aspect-[5/3] overflow-hidden bg-[#dfe2d8]">

          {!imageFailed ? (

            <img
              src={resource.image}
              alt={resource.imageAlt}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />

          ) : (

            <div className="flex h-full items-center justify-center p-8">

              <span className="font-serif text-3xl text-olive">

                {resource.category}

              </span>

            </div>

          )}

        </div>

        <div>

          <span className="text-sm font-medium text-olive">

            {resource.category}

          </span>

          <div className="mt-5 flex items-start justify-between gap-6">

            <h3 className="font-serif text-[clamp(34px,4vw,56px)] leading-[1.08] text-charcoal">

              {resource.title}

            </h3>

            <ArrowUpRight
              size={28}
              strokeWidth={1.3}
              className="mt-2 shrink-0 text-olive transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">

            {resource.description}

          </p>

          <span className="mt-8 inline-flex border-b border-olive/50 pb-2 text-sm font-medium text-olive">

            Read Patient Guide

          </span>

        </div>

      </Link>

    </article>
  );
}