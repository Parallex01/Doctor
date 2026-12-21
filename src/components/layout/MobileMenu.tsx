"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/data/navigation";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  onClose,
}: MobileMenuProps) {
  if (!open) return null;

  return (
    <nav
      aria-label="Mobile navigation"
      className="absolute left-0 top-full max-h-[80dvh] w-full overflow-y-auto border-t border-black/10 bg-ivory px-6 py-8 text-charcoal xl:hidden"
    >
      {navigation.map((item) => (
        <div
          key={item.href}
          className="border-b border-black/10"
        >
          <Link
            href={item.href}
            onClick={onClose}
            className="flex items-center justify-between py-4 font-serif text-3xl"
          >
            {item.label}
            <ArrowUpRight size={18} />
          </Link>

          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={onClose}
              className="block py-2 pl-4 text-sm text-muted"
            >
              {child.label}
            </Link>
          ))}
        </div>
      ))}

      <Link
        href="/appointment"
        onClick={onClose}
        className="mt-8 block bg-olive px-6 py-4 text-center text-sm text-white"
      >
        Book Appointment
      </Link>
    </nav>
  );
}