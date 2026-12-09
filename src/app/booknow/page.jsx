import BookNow from "@/components/BookNow/BookNow";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/booknow",
  false,
);
export default function Page() {
  return <BookNow />;
}
