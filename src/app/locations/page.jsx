import Locations from "@/components/Locations/Locations";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Private Theatre Locations",
  "Celebrate at Carnival Castle Private Theatres in Hyderabad. Perfect for birthdays, anniversaries, & special events with custom decor, food & privacy. Book now!!",
  "/locations",
  true,
);
export default function Page() {
  return <Locations />;
}
