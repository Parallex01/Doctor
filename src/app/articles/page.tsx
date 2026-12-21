import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { articles } from "@/data/articles";

export const metadata: Metadata = { title: "Health Articles", description: "Clear, practical reading on digestive health, liver health and surgical recovery." };

export default function ArticlesPage() {
  return <section className="bg-ivory pb-24 pt-36 md:pt-44"><Container><div className="max-w-3xl"><span className="eyebrow text-olive">Patient reading</span><h1 className="mt-8 font-serif text-[clamp(56px,7vw,112px)] leading-[0.94]">Useful context for better conversations.</h1><p className="mt-8 max-w-xl text-lg text-muted">Short guides to help you prepare for a consultation and understand the questions worth asking.</p></div><div className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">{articles.map((article) => <article key={article.id} className="group"><Link href={`/articles/${article.slug}`}><div className="aspect-[4/3] overflow-hidden bg-cream"><img src={article.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div><div className="mt-6 flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-olive"><span>{article.category}</span><span>{article.readTime}</span></div><h2 className="mt-4 font-serif text-4xl leading-tight">{article.title}</h2><p className="mt-4 text-sm leading-relaxed text-muted">{article.description}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-olive">Read article <ArrowUpRight size={15} /></span></Link></article>)}</div></Container></section>;
}
