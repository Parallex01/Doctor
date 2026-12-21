"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/lib/gsap";
import { animateReveal } from "@/animations/reveal.animation";
import useReducedMotion from "@/hooks/useReducedMotion";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
}

export default function TextReveal({
  children,
  className = "",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      animateReveal(ref.current);
    },
    {
      scope: ref,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}