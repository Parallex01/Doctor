"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import TreatmentCard from "@/components/medical/TreatmentCard";

import TreatmentCategories from "./TreatmentCategories";

import { treatments } from "@/data/treatments";

const categories = [
  "All Treatments",
  ...Array.from(
    new Set(
      treatments.map(
        (treatment) => treatment.category
      )
    )
  ),
];

export default function TreatmentsGrid() {
  const [activeCategory, setActiveCategory] =
    useState("All Treatments");

  const reducedMotion = useReducedMotion();

  const filteredTreatments =
    activeCategory === "All Treatments"
      ? treatments
      : treatments.filter(
          (treatment) =>
            treatment.category === activeCategory
        );

  return (
    <section
      id="treatment-catalogue"
      className="section-padding scroll-mt-24 bg-ivory"
    >

      <Container>

        <div className="mb-14 grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">

          <TextReveal>

            <span className="eyebrow text-olive">
              Surgical & Diagnostic Care
            </span>

            <h2 className="display-heading mt-7">
              Treatment
              <em className="block text-olive">
                options.
              </em>
            </h2>

          </TextReveal>

          <TextReveal>

            <p className="max-w-md text-base leading-relaxed text-muted">
              Explore the procedures, their clinical
              considerations and the steps involved
              in assessment, treatment planning
              and recovery.
            </p>

          </TextReveal>

        </div>

        <TreatmentCategories
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <div
          aria-live="polite"
          className="sr-only"
        >
          {filteredTreatments.length} treatments available.
        </div>

        <motion.div
          layout={!reducedMotion}
          className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2"
        >

          <AnimatePresence
            initial={false}
            mode="popLayout"
          >

            {filteredTreatments.map(
              (treatment) => (
                <motion.div
                  key={treatment.id}
                  layout={!reducedMotion}
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: reducedMotion ? 0 : -10,
                  }}
                  transition={{
                    duration: reducedMotion
                      ? 0
                      : 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >

                  <TreatmentCard
                    treatment={treatment}
                  />

                </motion.div>
              )
            )}

          </AnimatePresence>

        </motion.div>

      </Container>

    </section>
  );
}