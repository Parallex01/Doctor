import type { Article } from "@/types/article";
import { images } from "@/data/images";

export const articles: Article[] = [
  {
    id: "01",
    slug: "understanding-digestive-health",
    title: "Understanding Your Digestive Health",
    category: "Digestive Health",
    description:
      "An introduction to digestive health and preparing for a medical consultation.",
    image: images.articles.digestiveHealth,
    readTime: "5 min read",
  },
  {
    id: "02",
    slug: "understanding-liver-health",
    title: "A Closer Look at Liver Health",
    category: "Liver Health",
    description:
      "Understanding the role of the liver and discussing concerns with your doctor.",
    image: images.articles.liverHealth,
    readTime: "6 min read",
  },
  {
    id: "03",
    slug: "preparing-for-surgical-recovery",
    title: "Preparing for Surgical Recovery",
    category: "Patient Care",
    description:
      "Questions to discuss with your surgical team before and after treatment.",
    image: images.articles.recovery,
    readTime: "4 min read",
  },
];