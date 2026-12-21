"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

import NavigationLinks from "./NavigationLinks";
import MobileMenu from "./MobileMenu";
import { doctor } from "@/data/doctor";

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";

  const solid = scrolled || !isHome || menuOpen;

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "border-b border-black/5 bg-ivory text-charcoal"
          : "border-b border-white/15 bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-[88px] max-w-[1800px] items-center justify-between gap-5 px-5 md:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <span className="font-serif text-[42px] leading-none tracking-[-0.14em]">
            AR
          </span>

          <span className="border-l border-current/20 pl-4">
            <span className="block font-serif text-[28px] leading-tight">
              {doctor.name}
            </span>

            <span className="block text-[12px] font-medium uppercase tracking-[0.16em] opacity-70">
              {doctor.designation}
            </span>
          </span>
        </Link>

        <NavigationLinks />

        <Link
          href="/appointment"
          className={`navbar-appointment inline-flex items-center justify-center gap-5 text-[18px] ${
            solid ? "navbar-appointment-light" : ""
          }`}
        >
          Book Appointment
          <ArrowUpRight size={17} strokeWidth={1.4} />
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="p-2 xl:hidden"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
