import Button from "@/components/ui/Button";

export default function HeroContent() {
  return (
    <div className="relative z-20 max-w-[650px] ">
      <div
        data-hero-reveal
        className="eyebrow mb-8 text-[18px]! text-white/80 "
      >
        GI & HPB Surgical Care
      </div>

      <h1 className="font-serif text-[clamp(76px,7vw,155px)] font-medium leading-[0.82] tracking-[-0.045em] text-ivory">
        <span data-hero-reveal className="block">
          Precision.
        </span>

        <span data-hero-reveal className="block">
          Care.
        </span>

        <span
          data-hero-reveal
          className="block italic text-[#b9c4ad]"
        >
          Human.
        </span>
      </h1>

      <p
        data-hero-reveal
        className="mt-8 max-w-[440px] text-sm leading-relaxed text-white/75 md:text-[20px]"
      >
        Advanced gastrointestinal, liver and pancreatic
        surgical care with a thoughtful, personalised
        approach to every patient.
      </p>

      <div
        data-hero-reveal
        className="mt-9 flex flex-wrap items-center gap-4"
      >
        <Button href="/appointment" variant="light">
          Book a Consultation
        </Button>

        <Button href="/about" variant="outline">
          Meet the Doctor
        </Button>
      </div>
    </div>
  );
}