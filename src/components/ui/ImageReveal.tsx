"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import useReducedMotion from "@/hooks/useReducedMotion";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
}

export default function ImageReveal({
  children,
  className = "",
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      gsap.fromTo(
        ref.current,
        {
          clipPath: "inset(8% 0 8% 0)",
          opacity: 0.6,
        },
        {
          clipPath: "inset(0% 0 0% 0)",
          opacity: 1,
          duration: 1.3,
          ease: "power3.out",

          scrollTrigger: {
            trigger: ref.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    },
    {
      scope: ref,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}