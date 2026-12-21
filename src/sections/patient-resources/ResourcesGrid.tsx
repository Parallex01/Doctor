"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ResourceCard from "@/components/medical/ResourceCard";

import { patientResources } from "@/data/patient-resources";

const categories = [
  "All Resources",

  ...Array.from(
    new Set(
      patientResources.map(
        (resource) => resource.category
      )
    )
  ),
];

export default function ResourcesGrid() {
  const [activeCategory, setActiveCategory] =
    useState("All Resources");

  const reducedMotion = useReducedMotion();

  const filteredResources =
    activeCategory === "All Resources"
      ? patientResources
      : patientResources.filter(
          (resource) =>
            resource.category === activeCategory
        );

  return (
    <section
      id="resource-library"
      className="section-padding scroll-mt-24 border-t border-olive/20 bg-ivory"
    >

      <Container>

        <div className="mb-14 grid items-end gap-8 lg:grid-cols-2">

          <TextReveal>

            <span className="eyebrow text-olive">

              The Resource Library

            </span>

            <h2 className="display-heading mt-7">

              Information for

              <em className="block text-olive">

                every stage.

              </em>

            </h2>

          </TextReveal>

          <TextReveal>

            <p className="max-w-lg text-base leading-relaxed text-muted">

              Explore practical guides for
              consultations, treatment preparation
              and recovery. Each resource is
              designed to support conversations
              with your healthcare team.

            </p>

          </TextReveal>

        </div>

        <div
          role="group"
          aria-label="Filter patient resources"
          className="flex overflow-x-auto border-b border-olive/25"
        >

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              aria-pressed={
                activeCategory === category
              }
              onClick={() =>
                setActiveCategory(category)
              }
              className={`relative shrink-0 whitespace-nowrap px-6 py-5 text-sm font-medium transition-colors md:px-9 md:text-base ${
                activeCategory === category
                  ? "text-charcoal"
                  : "text-muted hover:text-olive"
              }`}
            >

              {category}

              <span
                className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-olive transition-transform duration-300 ${
                  activeCategory === category
                    ? "scale-x-100"
                    : "scale-x-0"
                }`}
              />

            </button>

          ))}

        </div>

        <p
          aria-live="polite"
          className="sr-only"
        >

          {filteredResources.length} resources shown.

        </p>

        <motion.div layout={!reducedMotion}>

          <AnimatePresence
            initial={false}
            mode="popLayout"
          >

            {filteredResources.map((resource) => (

              <motion.div
                key={resource.id}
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
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                }}
              >

                <ResourceCard resource={resource} />

              </motion.div>

            ))}

          </AnimatePresence>

        </motion.div>

      </Container>

    </section>
  );
}