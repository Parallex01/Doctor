"use client";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import type { Specialty } from "@/types/specialty";

export default function AnatomyIllustration({
  specialty,
}: {
  specialty: Specialty;
}) {
  const [failedImages, setFailedImages] =
    useState<string[]>([]);

  const reducedMotion = useReducedMotion();

  const failed = failedImages.includes(
    specialty.anatomy
  );

  return (
    <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#e5e7df] md:min-h-[500px]">

      <AnimatePresence mode="wait">

        <motion.div
          key={specialty.id}
          initial={{
            opacity: reducedMotion ? 1 : 0,
            y: reducedMotion ? 0 : 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
          }}
          className="flex h-full w-full items-center justify-center p-12"
        >

          {!failed ? (
            <img
              src={specialty.anatomy}
              alt={`${specialty.name} anatomical illustration`}
              onError={() =>
                setFailedImages((previous) =>
                  previous.includes(specialty.anatomy)
                    ? previous
                    : [...previous, specialty.anatomy]
                )
              }
              className="h-[280px] w-[85%] object-contain md:h-[380px]"
            />
          ) : (
            <div className="max-w-sm text-center">

              <p className="font-serif text-5xl text-olive md:text-6xl">
                {specialty.shortName}
              </p>

              <p className="mt-5 text-sm text-muted">
                Anatomical illustration unavailable.
              </p>

            </div>
          )}

        </motion.div>

      </AnimatePresence>

      <div className="absolute bottom-5 left-6 right-6 flex justify-between border-t border-olive/20 pt-4 text-[10px] uppercase tracking-widest text-olive">

        <span>{specialty.shortName}</span>

        <span>Clinical Anatomy</span>

      </div>

    </div>
  );
}