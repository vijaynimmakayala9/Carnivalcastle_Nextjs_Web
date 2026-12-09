import Image from "next/image";
export default function LogoLoader({
  label = "Loading your royal experience",
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[38svh] flex-col items-center justify-center gap-4 px-4 py-6 text-center"
    >
      <div className="relative grid size-28 place-items-center rounded-full border border-luxury-gold/40 bg-brand-white shadow-lg">
        <span
          aria-hidden="true"
          className="absolute -inset-2 rounded-full border-2 border-luxury-gold/20 border-t-royal-purple border-r-luxury-gold motion-safe:animate-spin"
        />
        <Image
          src="/images/logo.webp"
          alt="Carnival Castle"
          width={84}
          height={84}
          className="object-contain"
          priority
        />
      </div>
      <span className="font-serif text-lg font-bold text-royal-purple">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="h-1 w-20 overflow-hidden rounded-full bg-light-lavender"
      >
        <span className="block h-full w-full rounded-full bg-luxury-gold motion-safe:animate-pulse" />
      </span>
    </div>
  );
}
