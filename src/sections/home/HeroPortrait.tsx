import { images } from "@/data/images";
import { doctor } from "@/data/doctor";

export default function HeroPortrait() {
  return (
    <div
      data-hero-portrait
      className="pointer-events-none absolute bottom-0 right-0 z-10 h-[60%] w-full md:h-[94%] md:w-[58%]"
    >
      <img
        src={images.home.doctorHero}
        alt="Illustrative portrait of the doctor"
        fetchPriority="high"
        className="h-full w-full object-contain object-bottom"
      />

      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#101817] to-transparent" />

      <div className="absolute bottom-[12%] right-[8%] hidden text-right md:block">
        <h2 className="font-serif text-3xl text-white">
          {doctor.name}
        </h2>

        <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/65">
          {doctor.designation}
        </p>
      </div>
    </div>
  );
}