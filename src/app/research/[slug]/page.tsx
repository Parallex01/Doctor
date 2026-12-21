import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import { images } from "@/data/images";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: "research-overview" },
  ];
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Page({
  params,
}: PageProps) {
  await params;

  return <section className="bg-ivory pb-24 pt-36 md:pt-44"><Container><Link href="/research" className="inline-flex items-center gap-3 text-sm text-olive"><ArrowLeft size={17} /> Research overview</Link><div className="mt-14 grid items-end gap-12 lg:grid-cols-[0.9fr_1.1fr]"><div><span className="eyebrow text-olive">Research & education</span><h1 className="mt-8 font-serif text-[clamp(54px,7vw,108px)] leading-[0.94]">A practical interest in better decisions.</h1></div><img src={images.research.laboratory} alt="Clinician reviewing an abdominal scan" className="aspect-[16/10] w-full object-cover" /></div><article className="mt-20 max-w-3xl border-t border-olive/20 pt-12"><p className="font-serif text-4xl leading-tight">Clinical learning matters when it improves the clarity and quality of a patient&apos;s next decision.</p><p className="mt-8 text-lg leading-[1.9] text-muted">Research and continuing education are part of responsible surgical practice. They support careful review of technique, honest discussion of outcomes and a willingness to keep asking how care can be made safer and more understandable.</p><p className="mt-6 text-lg leading-[1.9] text-muted">This page shares areas of interest rather than presenting individual medical claims or treatment promises. Specific decisions should always be discussed in the context of your own health.</p></article></Container></section>;
}
