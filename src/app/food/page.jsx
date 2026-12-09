import Food from "@/components/Food/Food";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/food",
  false,
);
export default function Page() {
  return <Food />;
}
