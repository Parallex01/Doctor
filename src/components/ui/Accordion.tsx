"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export default function Accordion({
  items,
  className = "",
}: AccordionProps) {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const id = useId();
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`border-t border-olive/25 ${className}`}
    >
      {items.map((item, index) => {
        const active = activeIndex === index;

        const buttonId = `${id}-button-${index}`;
        const panelId = `${id}-panel-${index}`;

        return (
          <div
            key={item.question}
            className="border-b border-olive/25"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={active}
                aria-controls={panelId}
                onClick={() =>
                  setActiveIndex(
                    active ? null : index
                  )
                }
                className="group flex w-full items-center justify-between gap-8 py-7 text-left md:py-9"
              >
                <span className="font-serif text-[26px] leading-tight text-charcoal transition-colors group-hover:text-olive md:text-[32px]">
                  {item.question}
                </span>

                <span
                  className={`shrink-0 text-olive transition-transform duration-300 ${
                    active ? "rotate-45" : ""
                  }`}
                >
                  <Plus
                    size={23}
                    strokeWidth={1.3}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
            >
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl pb-8 pr-6 text-[15px] leading-relaxed text-muted md:text-base">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </div>
  );
}