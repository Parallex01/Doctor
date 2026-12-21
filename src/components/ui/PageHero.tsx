import type { ReactNode } from "react";
import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import ImageReveal from "@/components/ui/ImageReveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
  dark?: boolean;
}

export default function PageHero({
  eyebrow,
  title,
  accent,
  description,
  image,
  imageAlt = "",
  children,
  dark = false,
}: PageHeroProps) {
  return (
    <section
      className={`overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44 ${
        dark
          ? "bg-charcoal text-ivory"
          : "bg-ivory text-charcoal"
      }`}
    >
      <Container>
        <div
          className={`grid items-center gap-14 ${
            image
              ? "lg:grid-cols-[1.05fr_0.95fr]"
              : "max-w-5xl"
          }`}
        >
          <TextReveal>
            <span className="eyebrow opacity-70">
              {eyebrow}
            </span>

            <h1 className="mt-8 font-serif text-[clamp(52px,6vw,100px)] leading-[0.95]">
              {title}

              {accent && (
                <em
                  className={`mt-2 block font-normal ${
                    dark
                      ? "text-[#b9c4ad]"
                      : "text-olive"
                  }`}
                >
                  {accent}
                </em>
              )}
            </h1>

            {description && (
              <p className="mt-8 max-w-xl text-base leading-relaxed opacity-75 md:text-lg">
                {description}
              </p>
            )}

            {children && (
              <div className="mt-9">
                {children}
              </div>
            )}
          </TextReveal>

          {image && (
            <ImageReveal className="aspect-[4/5] bg-cream lg:aspect-[5/6]">
              <img
                src={image}
                alt={imageAlt}
                className="h-full w-full object-cover"
              />
            </ImageReveal>
          )}
        </div>
      </Container>
    </section>
  );
}