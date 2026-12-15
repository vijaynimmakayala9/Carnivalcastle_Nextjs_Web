import { redirect } from "next/navigation";
import BookNow from "@/components/BookNow/BookNow";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/booknow",
  false,
);
export default async function Page({ searchParams }) {
  const p = await searchParams;
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(p || {}))
    if (typeof v === "string") q.set(k, v);
  if (
    ["plan", "theatre", "occasion", "source", "offer", "coupon"].some((k) =>
      q.has(k),
    )
  )
    redirect("/bookingsummary?" + q.toString());
  return <BookNow />;
}
