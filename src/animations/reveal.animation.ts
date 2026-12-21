import { gsap } from "@/lib/gsap";

export function animateReveal(element: HTMLElement) {
  return gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 35,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: element,
        start: "top 90%",
        once: true,
      },
    }
  );
}