"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import AnatomyIllustration from "@/components/medical/AnatomyIllustration";

import { specialties } from "@/data/specialties";

export default function AnatomyExplorer() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const reducedMotion = useReducedMotion();

  const activeSpecialty =
    specialties[activeIndex];

  return (
    <section
      id="anatomy-explorer"
      className="section-padding bg-ivory"
    >
      <Container>

        <TextReveal className="mb-16 max-w-4xl">

          <span className="eyebrow text-olive">
            Explore Clinical Anatomy
          </span>

          <h2 className="display-heading mt-7">
            Understanding
            <em className="block text-olive">
              the human body.
            </em>
          </h2>

        </TextReveal>

        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          <div>

            <div className="border-t border-olive/25">

              {specialties.map(
                (specialty, index) => {
                  const active =
                    activeIndex === index;

                  return (
                    <button
                      key={specialty.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setActiveIndex(index)
                      }
                      className={`group flex w-full items-center justify-between gap-5 border-b border-olive/25 px-4 py-7 text-left transition-colors duration-300 md:py-9 ${
                        active
                          ? "bg-olive/10 text-olive"
                          : "text-muted hover:bg-olive/5"
                      }`}
                    >

                      <div className="flex items-center gap-5">

                        <span className="text-xs">
                          {specialty.id}
                        </span>

                        <span className="font-serif text-3xl md:text-4xl">
                          {specialty.shortName}
                        </span>

                      </div>

                      <ArrowUpRight
                        size={22}
                        strokeWidth={1.3}
                        className={`shrink-0 transition-transform duration-300 ${
                          active
                            ? "-translate-y-1 translate-x-1"
                            : ""
                        }`}
                      />

                    </button>
                  );
                }
              )}

            </div>

            <div className="mt-10 min-h-[220px]">

              <AnimatePresence mode="wait">

                <motion.div
                  key={activeSpecialty.id}
                  initial={{
                    opacity: reducedMotion ? 1 : 0,
                    y: reducedMotion ? 0 : 12,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.3,
                  }}
                >

                  <h3 className="font-serif text-3xl text-charcoal md:text-4xl">
                    {activeSpecialty.name}
                  </h3>

                  <p className="mt-5 text-base text-muted">
                    {activeSpecialty.description}
                  </p>

                  <Link
                    href={`/specialties/${activeSpecialty.slug}`}
                    className="mt-7 inline-flex items-center gap-5 border-b border-olive pb-2 text-sm font-medium text-olive"
                  >
                    Explore Specialty

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.3}
                    />
                  </Link>

                </motion.div>

              </AnimatePresence>

            </div>

          </div>

          <AnatomyIllustration
            specialty={activeSpecialty}
          />

        </div>

      </Container>
    </section>
  );
}