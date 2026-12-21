import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/types/article";

export default function ArticleCard({
  article,
}: {
  article: Article;
}) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block"
    >
      <div className="aspect-[16/11] overflow-hidden bg-cream">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="image-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex items-center justify-between gap-4 py-5 text-[10px] font-medium uppercase tracking-wider text-muted">
        <span>{article.category}</span>
        <span>{article.readTime}</span>
      </div>

      <h3 className="font-serif text-4xl">
        {article.title}
      </h3>

      <p className="mt-4 text-sm text-muted">
        {article.description}
      </p>

      <div className="mt-6 flex items-center gap-3 border-b border-black/10 pb-5 text-xs font-semibold text-olive">
        Read Article
        <ArrowUpRight size={16} />
      </div>
    </Link>
  );
}