"use client";

import { Printer } from "lucide-react";

export default function PrintResourceButton() {
  function handlePrint() {
    window.print();
  }

  return (
    <button
      type="button"
      onClick={handlePrint}
      className="print-hidden group inline-flex min-h-[52px] items-center justify-center gap-4 border border-olive/40 px-6 py-4 text-sm font-medium text-olive transition-colors duration-300 hover:bg-olive hover:text-white"
    >

      <Printer
        size={18}
        strokeWidth={1.4}
      />

      Print / Save as PDF

    </button>
  );
}