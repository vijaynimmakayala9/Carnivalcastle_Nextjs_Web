import Occassions from "@/components/Occassions/Occassions";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/occassions",
  false,
);
export default function Page() {
  return <Occassions />;
}
