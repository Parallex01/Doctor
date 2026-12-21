"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

import { facilities } from "@/data/facilities";

export default function ClinicShowcase() {
  const galleryRef = useRef<HTMLDivElement>(null);

  function scrollGallery(direction: number) {
    const gallery = galleryRef.current;

    if (!gallery) return;

    gallery.scrollBy({
      left: gallery.clientWidth * 0.65 * direction,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section className="section-padding overflow-hidden bg-cream">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Our clinic"
            title={
              <>
                A space designed
                <br />

                <em className="text-olive">
                  around you.
                </em>
              </>
            }
            description="An environment that prioritises privacy, comfort and meaningful conversations."
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous clinic image"
              onClick={() => scrollGallery(-1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-olive/30 transition-colors hover:bg-olive hover:text-white"
            >
              <ArrowLeft size={20} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              aria-label="Next clinic image"
              onClick={() => scrollGallery(1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-olive/30 transition-colors hover:bg-olive hover:text-white"
            >
              <ArrowRight size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </Container>

      <div
        ref={galleryRef}
        className="horizontal-gallery mt-14 px-5 md:px-12"
        tabIndex={0}
        aria-label="Clinic image gallery"
      >
        {facilities.map((facility) => (
          <figure
            key={facility.id}
            className="w-[85vw] md:w-[58vw] lg:w-[45vw]"
          >
            <div className="aspect-[16/10] overflow-hidden bg-olive/10">
              <img
                src={facility.image}
                alt={facility.name}
                loading="lazy"
                className="image-cover"
              />
            </div>

            <figcaption className="flex items-start justify-between gap-4 border-b border-olive/20 py-6">
              <div>
                <h3 className="font-serif text-3xl">
                  {facility.name}
                </h3>

                <p className="mt-2 text-xs text-muted">
                  {facility.description}
                </p>
              </div>

              <span className="text-xs text-muted">
                {facility.id}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      <Container className="mt-10">
        <p className="mb-5 text-xs text-muted">
          Illustrative clinic photography for this website template.
        </p>

        <Button href="/clinic">
          Explore Our Clinic
        </Button>
      </Container>
    </section>
  );
}