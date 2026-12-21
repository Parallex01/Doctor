import Container from "@/components/ui/Container";
import TextReveal from "@/components/ui/TextReveal";
import Button from "@/components/ui/Button";

interface PageCTAProps {
  title?: string;
  description?: string;
}

export default function PageCTA({
  title = "Begin with a conversation.",
  description = "Discuss your concerns, understand your options and explore the next steps in your care.",
}: PageCTAProps) {
  return (
    <section className="bg-olive py-20 text-ivory md:py-28">
      <Container>
        <TextReveal className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <h2 className="font-serif text-[clamp(44px,5vw,76px)]">
              {title}
            </h2>

            <p className="mt-5 max-w-xl text-white/75">
              {description}
            </p>
          </div>

          <div className="shrink-0">
            <Button
              href="/appointment"
              variant="light"
            >
              Request a Consultation
            </Button>
          </div>
        </TextReveal>
      </Container>
    </section>
  );
}
