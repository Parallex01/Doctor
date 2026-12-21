import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-ivory px-6 pt-24">
      <div className="text-center">
        <span className="font-serif text-[120px] leading-none text-olive md:text-[180px]">
          404
        </span>

        <h1 className="mt-4 font-serif text-5xl">
          Page not found.
        </h1>

        <p className="mt-5 text-muted">
          The page you are looking for is unavailable.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block bg-olive px-8 py-4 text-sm text-white"
        >
          Return to Homepage
        </Link>
      </div>
    </section>
  );
}