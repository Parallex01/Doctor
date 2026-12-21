"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { navigation } from "@/data/navigation";

export default function NavigationLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-6 xl:flex 2xl:gap-8"
    >
      {navigation.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <div key={item.href} className="group relative">
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="relative flex items-center gap-1 whitespace-nowrap py-4 text-[20px] font-medium"
            >
              {item.label}

              {item.children && (
                <ChevronDown size={12} />
              )}

              <span
                className={`absolute bottom-2 left-0 h-px bg-current transition-all duration-300 ${
                  active
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>

            {item.children && (
              <div className="invisible absolute left-0 top-full min-w-[220px] translate-y-2 border border-black/5 bg-ivory p-3 text-charcoal opacity-0 shadow-lg transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {item.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block px-4 py-3 text-xs transition-colors hover:bg-cream"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}