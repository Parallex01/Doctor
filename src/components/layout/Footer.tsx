import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/config/site.config";

export default function Footer() {
  return (
    <footer className="bg-[#1c251d] text-ivory">
      <Container className="pb-8 pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-5"
            >
              <span className="font-serif text-6xl tracking-[-0.12em]">
                AR
              </span>

              <div className="border-l border-white/20 pl-5">
                <h2 className="font-serif text-3xl">
                  {siteConfig.doctorName}
                </h2>

                <p className="mt-1 text-[10px] uppercase tracking-widest text-white/60">
                  {siteConfig.designation}
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm text-white/60">
              Personalised surgical care, guided by clinical
              understanding, compassion and clear
              communication.
            </p>

            <Link
              href="/appointment"
              className="mt-7 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-xs font-semibold"
            >
              Request a Consultation
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div>
            <h3 className="mb-6 font-serif text-3xl">
              Explore
            </h3>

            <div className="space-y-4">
              {footerNavigation.explore.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-xs text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-serif text-3xl">
              Patient Care
            </h3>

            <div className="space-y-4">
              {footerNavigation.patientCare.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-xs text-white/65 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 font-serif text-3xl">
              Get in Touch
            </h3>

            <div className="space-y-4 text-xs text-white/65">
              {siteConfig.contact.address && (
                <p>{siteConfig.contact.address}</p>
              )}

              {siteConfig.contact.phone && (
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="block"
                >
                  {siteConfig.contact.phone}
                </a>
              )}

              {siteConfig.contact.email && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="block"
                >
                  {siteConfig.contact.email}
                </a>
              )}

              <p>Consultations by appointment.</p>

              <Link href="/contact" className="block">
                Contact Information
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-8">
          <p className="max-w-4xl text-[11px] leading-relaxed text-white/50">
            The information on this website is for general education and does not replace a consultation with a qualified medical professional.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6 text-[11px] text-white/50">
            <span>
              © {siteConfig.name}. All rights reserved.
            </span>

            <div className="flex flex-wrap gap-6">
              {footerNavigation.legal.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
