import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import ArticleCard from "@/components/medical/ArticleCard";
import TextReveal from "@/components/ui/TextReveal";

import { articles } from "@/data/articles";

export default function LatestArticles() {
  return (
    <section className="section-padding bg-ivory">
      <Container>
        <TextReveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              eyebrow="Insights & resources"
              title={
                <>
                  Knowledge is
                  <br />

                  <em className="text-olive">
                    part of care.
                  </em>
                </>
              }
              description="Explore educational resources to help prepare for conversations about your health."
            />

            <Button href="/articles" variant="outline">
              Explore All Articles
            </Button>
          </div>
        </TextReveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <TextReveal key={article.id}>
              <ArticleCard article={article} />
            </TextReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}