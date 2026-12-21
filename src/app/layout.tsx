import type { Metadata } from "next";
import type { ReactNode } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aarogya Clinic",
    template: "%s | Aarogya Clinic",
  },

  description:
    "A personalised approach to gastrointestinal and HPB surgical care.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScrollProvider>
          <Navbar />

          <main id="main-content">{children}</main>

          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}


