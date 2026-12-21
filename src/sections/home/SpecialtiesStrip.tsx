import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { specialties } from "@/data/specialties";

export default function SpecialtiesStrip() {
  return (
    <section
      id="specialties"
      className="border-b border-black/10 bg-ivory"
    >
      <div className="site-container grid grid-cols-2 lg:grid-cols-4">
        {specialties.map((specialty, index) => (
          <Link
            key={specialty.id}
            href={`/specialties/${specialty.slug}`}
            className={`group flex items-center justify-between gap-4 border-black/10 px-3 py-7 transition-colors hover:bg-cream md:px-6 md:py-9 ${
              index % 2 === 0 ? "border-r" : ""
            } ${index < 2 ? "border-b lg:border-b-0" : ""} ${
              index === 1 ? "lg:border-r" : ""
            }`}
          >
            <div>
              <span className="text-[10px] tracking-widest text-muted">
                {specialty.id}
              </span>

              <h3 className="mt-2 font-serif text-2xl md:text-3xl">
                {specialty.shortName}
              </h3>
            </div>

            <ArrowUpRight
              size={19}
              strokeWidth={1.3}
              className="shrink-0 text-olive transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}