import { gsap } from "@/lib/gsap";

export function animateHero(root: HTMLElement) {
  const timeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  timeline
    .fromTo(
      root.querySelector("[data-hero-background]"),
      {
        scale: 1.07,
      },
      {
        scale: 1,
        duration: 2,
      },
      0
    )
    .fromTo(
      root.querySelector("[data-hero-portrait]"),
      {
        opacity: 0,
        x: 40,
      },
      {
        opacity: 1,
        x: 0,
        duration: 1.5,
      },
      0.1
    )
    .fromTo(
      root.querySelectorAll("[data-hero-reveal]"),
      {
        opacity: 0,
        y: 35,
      },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1,
      },
      0.25
    );

  return timeline;
}