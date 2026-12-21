import type { Metadata } from "next";
import HomePage from "@/sections/home/HomePage";

export const metadata: Metadata = {
  title: "Dr. Arjun Rathore | Aarogya Clinic",

  description:
    "Explore personalised gastrointestinal, liver and pancreatic surgical care at Aarogya Clinic.",
};

export default function Page() {
  return <HomePage />;
}