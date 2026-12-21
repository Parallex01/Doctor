import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Container from "@/components/ui/Container";
import { articles } from "@/data/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { slug: "understanding-digestive-health" },
    { slug: "understanding-liver-health" },
    { slug: "preparing-for-surgical-recovery" },
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return { title: article?.title ?? "Article", description: article?.description };
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Page({
  params,
}: PageProps) {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);
  if (!article) return null;
  const paragraphs = {
    "understanding-digestive-health": ["Digestive symptoms can have many causes, and a useful first step is to describe what you are experiencing clearly: when it began, what makes it better or worse and how it affects daily life.", "A consultation is a conversation as much as an examination. Bring previous reports and make a note of the questions you want answered. Understanding the reason for each investigation can make the next step feel more manageable."],
    "understanding-liver-health": ["The liver performs many important functions, including processing nutrients, supporting digestion and helping the body manage waste. Changes in liver health can be found through symptoms, examination or routine testing.", "If a report has raised a concern, take time to discuss what it means in your own circumstances. A result is a starting point for a clinical conversation, not a diagnosis by itself."],
    "preparing-for-surgical-recovery": ["Recovery begins before a procedure. Understanding the plan, arranging practical support and knowing which questions to ask can make the period after treatment easier to navigate.", "Your surgical team should explain what to expect, which symptoms are part of normal recovery and when to ask for help. Recovery is individual, so follow the specific advice given to you."],
  }[article.slug] ?? [];
  return <section className="bg-ivory pb-24 pt-36 md:pt-44"><Container><Link href="/articles" className="inline-flex items-center gap-3 text-sm text-olive"><ArrowLeft size={17} /> All articles</Link><div className="mt-14 grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr]"><div><span className="eyebrow text-olive">{article.category}</span><h1 className="mt-8 font-serif text-[clamp(54px,7vw,108px)] leading-[0.94]">{article.title}</h1><p className="mt-8 max-w-xl text-lg text-muted">{article.description}</p></div><img src={article.image} alt="" className="aspect-[4/3] w-full object-cover" /></div><article className="mt-20 max-w-3xl border-t border-olive/20 pt-12">{paragraphs.map((paragraph) => <p key={paragraph} className="mb-7 text-lg leading-[1.9] text-muted">{paragraph}</p>)}<p className="mt-12 border-t border-olive/20 pt-8 text-sm text-muted">This article is for general education and does not replace individual medical advice.</p></article></Container></section>;
}
