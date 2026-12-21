import { ArrowDown } from "lucide-react";

export default function HeroCredentials() {
  return (
    <div className="relative z-30 border-t border-white/20">
      <div className="site-container flex min-h-[88px] items-center justify-between gap-8 py-5">
        <div className="flex flex-wrap gap-x-10 gap-y-2 text-[10px] font-medium uppercase tracking-[0.12em] text-white/65">
          <span>Gastrointestinal Surgery</span>
          <span>Liver & Pancreatic Care</span>

          <span className="hidden lg:inline">
            Personalised Treatment
          </span>
        </div>

        <a
          href="#specialties"
          className="flex shrink-0 items-center gap-3 text-xs text-white/80"
        >
          <span className="hidden md:inline">
            Scroll to explore
          </span>

          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30">
            <ArrowDown size={17} strokeWidth={1.5} />
          </span>
        </a>
      </div>
    </div>
  );
}