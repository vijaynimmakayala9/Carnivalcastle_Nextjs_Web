import BookingDetails from "@/components/BookingDetails/BookingDetails";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/bookingdetails",
  false,
);
export default function Page() {
  return <BookingDetails />;
}
