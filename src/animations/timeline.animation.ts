import { gsap } from "@/lib/gsap";

export function animateTimeline(root: HTMLElement) {
  const line = root.querySelector<HTMLElement>("[data-journey-line]");
  const steps = root.querySelectorAll<HTMLElement>("[data-journey-step]");

  if (line) {
    gsap.fromTo(line, { scaleX: 0 }, {
      scaleX: 1,
      transformOrigin: "left center",
      ease: "none",
      scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 70%", scrub: 0.6 },
    });
  }

  steps.forEach((step) => {
    gsap.fromTo(step, { opacity: 0, y: 24 }, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: step, start: "top 86%", once: true },
    });
  });
}

export function animateVerticalJourney(
  root: HTMLElement
) {
  const track =
    root.querySelector<HTMLElement>(
      "[data-vertical-track]"
    );

  const progress =
    root.querySelector<HTMLElement>(
      "[data-vertical-progress]"
    );

  const stages =
    root.querySelectorAll<HTMLElement>(
      "[data-vertical-stage]"
    );

  if (!track || !progress) return;

  // Progress line animation

  gsap.fromTo(
    progress,
    {
      scaleY: 0,
    },
    {
      scaleY: 1,
      ease: "none",

      scrollTrigger: {
        trigger: track,
        start: "top 70%",
        end: "bottom 65%",
        scrub: 0.6,
      },
    }
  );

  // Individual stage reveals

  stages.forEach((stage) => {
    const marker = stage.querySelector(
      "[data-stage-marker]"
    );

    const content = stage.querySelector(
      "[data-stage-content]"
    );

    if (content) {
      gsap.fromTo(
        content,
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",

          scrollTrigger: {
            trigger: stage,
            start: "top 85%",
            once: true,
          },
        }
      );
    }

    if (marker) {
      gsap.fromTo(
        marker,
        {
          backgroundColor: "#171c1e",
          borderColor: "#77816f",
        },
        {
          backgroundColor: "#b9c4ad",
          borderColor: "#b9c4ad",
          duration: 0.45,

          scrollTrigger: {
            trigger: stage,
            start: "top 70%",
            toggleActions:
              "play none none reverse",
          },
        }
      );
    }
  });
}
