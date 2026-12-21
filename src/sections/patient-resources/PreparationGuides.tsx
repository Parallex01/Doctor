"use client";

import { useState } from "react";

import {
  Check,
  RotateCcw,
} from "lucide-react";

import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";

import { patientResources } from "@/data/patient-resources";

interface PreparationGuidesProps {
  items?: string[];
  title?: string;
  description?: string;
}

export default function PreparationGuides({
  items = patientResources[0].checklist,

  title = "Prepare with confidence.",

  description =
    "Use this practical checklist to organise your next healthcare appointment.",
}: PreparationGuidesProps) {
  const [completed, setCompleted] =
    useState<string[]>([]);

  const completedCount = items.filter(
    (item) => completed.includes(item)
  ).length;

  const progress = items.length
    ? (completedCount / items.length) * 100
    : 0;

  function toggleItem(item: string) {
    setCompleted((previous) =>
      previous.includes(item)
        ? previous.filter(
            (value) => value !== item
          )
        : [...previous, item]
    );
  }

  function resetChecklist() {
    setCompleted([]);
  }

  return (
    <section
      id="preparation-checklist"
      className="section-padding scroll-mt-24 bg-charcoal text-ivory"
    >

      <Container>

        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

          <TextReveal>

            <span className="eyebrow text-[#b9c4ad]">

              Practical Preparation

            </span>

            <h2 className="mt-8 font-serif text-[clamp(48px,5.5vw,86px)] leading-[0.98]">

              {title}

            </h2>

            <p className="mt-8 max-w-lg text-base leading-relaxed text-white/65">

              {description}

            </p>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/55">

              This checklist is a general
              organisational tool. Follow any
              specific instructions provided by
              your healthcare team.

            </p>

          </TextReveal>

          <div>

            <div className="mb-6 flex items-center justify-between gap-5">

              <p
                aria-live="polite"
                className="text-sm text-[#b9c4ad]"
              >

                {completedCount} of {items.length} completed

              </p>

              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"
              >

                <RotateCcw
                  size={15}
                  strokeWidth={1.5}
                />

                Reset

              </button>

            </div>

            <div
              role="progressbar"
              aria-label="Checklist completion"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={items.length}
              className="h-[3px] overflow-hidden bg-white/15"
            >

              <div
                className="h-full bg-[#b9c4ad] transition-all duration-500 motion-reduce:transition-none"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

            <div className="mt-8 border-t border-white/20">

              {items.map((item) => {
                const checked =
                  completed.includes(item);

                return (

                  <label
                    key={item}
                    className="group flex cursor-pointer items-center gap-5 border-b border-white/20 py-6"
                  >

                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleItem(item)
                      }
                      className="peer sr-only"
                    />

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[#b9c4ad] ${
                        checked
                          ? "border-[#b9c4ad] bg-[#b9c4ad] text-charcoal"
                          : "border-white/35 group-hover:border-[#b9c4ad]"
                      }`}
                    >

                      {checked && (
                        <Check
                          size={17}
                          strokeWidth={1.7}
                        />
                      )}

                    </span>

                    <span
                      className={`text-base leading-relaxed transition-colors ${
                        checked
                          ? "text-white/50 line-through"
                          : "text-ivory"
                      }`}
                    >

                      {item}

                    </span>

                  </label>

                );
              })}

            </div>

            {items.length > 0 &&
              completedCount === items.length && (

                <p
                  role="status"
                  className="mt-7 text-sm text-[#b9c4ad]"
                >

                  Your preparation checklist is complete.

                </p>

              )}

          </div>

        </div>

      </Container>

    </section>
  );
}