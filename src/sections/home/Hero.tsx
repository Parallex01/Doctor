"use client";

import { useRef } from "react";
import { useGSAP } from "@/lib/gsap";
import { animateHero } from "@/animations/hero.animation";
import useReducedMotion from "@/hooks/useReducedMotion";

import { images } from "@/data/images";

import HeroContent from "./HeroContent";
import HeroPortrait from "./HeroPortrait";
import HeroCredentials from "./HeroCredentials";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ref.current || reducedMotion) return;

      animateHero(ref.current);
    },
    {
      scope: ref,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-[#101817] text-white"
    >
      <div className="relative min-h-[1050px] overflow-hidden md:min-h-[max(760px,calc(100svh-88px))]">
        <div
          data-hero-background
          className="absolute inset-0 -z-10"
        >
          <img
            src={images.home.heroBackground}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover opacity-40"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#101817] via-[#101817]/85 to-[#101817]/20" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101817] via-transparent to-black/30" />

        <HeroPortrait />

        <div className="site-container relative z-20 flex min-h-[inherit] items-start pb-[440px] pt-[145px] md:items-center md:pb-20 md:pt-32">
          <HeroContent />
        </div>
      </div>

      <HeroCredentials />
    </section>
  );
}