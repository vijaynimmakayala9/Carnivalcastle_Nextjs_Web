import BookingSummary from "@/components/BookingSummary/BookingSummary";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/bookingsummary",
  false,
);
export default function Page() {
  return <BookingSummary />;
}
