"use client";
export default function ErrorPage({ reset }) {
  return (
    <section role="alert" className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-serif text-4xl font-bold">Something went wrong.</h1>
      <p className="my-5 text-secondary-text">Try this page again.</p>
      <button
        onClick={reset}
        className="rounded-xl bg-royal-purple px-5 py-3 font-bold text-white-text"
      >
        Try again
      </button>
    </section>
  );
}
  