import type { Qualification } from "@/data/qualifications";

export default function QualificationCard({
  qualification,
}: {
  qualification: Qualification;
}) {
  return (
    <article className="border-b border-olive/20 py-7">

      {qualification.year && (
        <p className="mb-3 text-sm text-muted">
          {qualification.year}
        </p>
      )}

      <h3 className="font-serif text-3xl text-charcoal">
        {qualification.title}
      </h3>

      <p className="mt-3 text-base text-olive">
        {qualification.institution}
      </p>

      {qualification.description && (
        <p className="mt-4 text-sm text-muted">
          {qualification.description}
        </p>
      )}

    </article>
  );
}