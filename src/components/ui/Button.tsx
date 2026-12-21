import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  href: string;
  variant?: "primary" | "outline" | "light" | "ghost";
  className?: string;
  arrow?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className,
  arrow = true,
}: ButtonProps) {
  const variants = {
    primary:
      "bg-olive text-white hover:bg-olive-dark",

    outline:
      "border border-current bg-transparent hover:bg-current/5",

    light:
      "bg-ivory text-charcoal hover:bg-white",

    ghost:
      "bg-transparent underline underline-offset-8",
  };

  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-[54px] items-center justify-center gap-5 px-7 py-4 text-[12px] font-semibold transition-colors duration-300",
        variants[variant],
        className
      )}
    >
      {children}

      {arrow && (
        <ArrowUpRight
          size={17}
          strokeWidth={1.5}
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}