"use client";

interface TreatmentCategoriesProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function TreatmentCategories({
  categories,
  activeCategory,
  onCategoryChange,
}: TreatmentCategoriesProps) {
  return (
    <div
      role="group"
      aria-label="Filter treatments"
      className="flex overflow-x-auto border-b border-olive/25"
    >

      {categories.map((category) => {
        const active =
          activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={active}
            onClick={() =>
              onCategoryChange(category)
            }
            className={`relative shrink-0 whitespace-nowrap px-5 py-5 text-sm font-medium transition-colors duration-300 md:px-8 md:text-base ${
              active
                ? "text-charcoal"
                : "text-muted hover:text-olive"
            }`}
          >

            {category}

            <span
              className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-olive transition-transform duration-300 ${
                active
                  ? "scale-x-100"
                  : "scale-x-0"
              }`}
            />

          </button>
        );
      })}

    </div>
  );
}