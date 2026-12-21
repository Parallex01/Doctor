"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import { doctor } from "@/data/doctor";

export default function AppointmentPage() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSubmitted(true); }
  return (
    <section className="bg-ivory pb-24 pt-36 md:pt-44"><Container><div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
      <div><span className="eyebrow text-olive">Request a consultation</span><h1 className="mt-8 font-serif text-[clamp(54px,7vw,108px)] leading-[0.95]">Start with a conversation.</h1><p className="mt-8 max-w-md text-muted">Share a few details and the clinic team can help arrange a suitable consultation with {doctor.name}.</p><div className="mt-12 border-t border-olive/20 pt-6 text-sm text-muted"><p>Consultations are arranged by appointment.</p><p className="mt-2">Please bring previous reports or imaging that may help with your discussion.</p></div></div>
      <div className="bg-cream p-6 md:p-10">{submitted ? <div className="flex min-h-[390px] flex-col justify-center"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-white"><Check size={22} /></div><h2 className="mt-8 font-serif text-5xl">Request received.</h2><p className="mt-5 max-w-md text-muted">Thank you. The clinic team can follow up with you to confirm availability and the next step.</p><Link href="/" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-olive">Return home <ArrowUpRight size={16} /></Link></div> : <form onSubmit={handleSubmit} className="space-y-6"><div className="grid gap-6 md:grid-cols-2"><label className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Name<input required name="name" className="mt-3 w-full border-b border-olive/30 bg-transparent px-0 py-3 text-base font-normal tracking-normal outline-none focus:border-olive" /></label><label className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Phone or email<input required name="contact" className="mt-3 w-full border-b border-olive/30 bg-transparent px-0 py-3 text-base font-normal tracking-normal outline-none focus:border-olive" /></label></div><label className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">What would you like to discuss?<textarea name="message" rows={5} className="mt-3 w-full resize-none border border-olive/25 bg-ivory/60 p-4 text-base font-normal tracking-normal outline-none focus:border-olive" /></label><button type="submit" className="inline-flex items-center gap-4 bg-olive px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-olive-dark">Send request <ArrowUpRight size={17} /></button><p className="text-xs leading-relaxed text-muted">This form does not provide emergency medical care. If you need urgent help, contact local emergency services.</p></form>}</div>
    </div></Container></section>
  );
}
