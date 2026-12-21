import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { images } from "@/data/images";

export const metadata: Metadata = { title: "Our Clinic", description: "A calm, considered setting for consultation and care at Aarogya Clinic." };
const spaces = [["Consultation room", images.clinic.consultationRoom, "A private setting for careful conversations."], ["Reception & lounge", images.clinic.reception, "A welcoming first point of contact."], ["Surgical environment", images.clinic.operationTheatre, "Facilities selected around safety and precision."]];

export default function ClinicPage() {
  return <section className="bg-ivory pb-24 pt-36 md:pt-44"><Container><div className="grid items-end gap-12 lg:grid-cols-[0.85fr_1.15fr]"><div><span className="eyebrow text-olive">Aarogya Clinic</span><h1 className="mt-8 font-serif text-[clamp(58px,7vw,112px)] leading-[0.92]">A space designed around you.</h1></div><div><img src={images.clinic.reception} alt="Clinic reception" className="aspect-[16/9] w-full object-cover" /><p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">The clinic is designed to give patients room to ask questions, review options and make decisions with care.</p></div></div><div className="mt-24 grid gap-8 md:grid-cols-3">{spaces.map(([name, image, description]) => <figure key={name}><div className="aspect-[4/3] overflow-hidden bg-cream"><img src={image} alt={name} className="h-full w-full object-cover" /></div><figcaption className="border-b border-olive/20 py-5"><h2 className="font-serif text-3xl">{name}</h2><p className="mt-2 text-sm text-muted">{description}</p></figcaption></figure>)}</div><div className="mt-20 grid gap-8 border-t border-olive/20 pt-12 md:grid-cols-3"><div><span className="eyebrow text-olive">Before you visit</span></div><p className="text-muted">Bring previous reports, imaging and a current list of medicines if they are relevant to your consultation.</p><Link href="/appointment" className="inline-flex items-center gap-3 text-sm font-semibold text-olive">Request a consultation <ArrowUpRight size={16} /></Link></div></Container></section>;
}
