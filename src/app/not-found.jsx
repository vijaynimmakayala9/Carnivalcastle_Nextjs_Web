import Link from "next/link";
export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-sm font-bold text-royal-purple">404</p>
      <h1 className="mt-3 font-serif text-4xl font-bold">
        This page is not available.
      </h1>
      <p className="my-5 text-secondary-text">
        Find your next celebration on the home page.
      </p>
      <Link
        className={
          "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-purple focus-visible:ring-2 focus-visible:ring-light-gold disabled:cursor-not-allowed disabled:opacity-50 bg-luxury-gold text-deep-purple hover:bg-light-gold"
        }
        href="/"
      >
        Return home
      </Link>
    </section>
  );
}
