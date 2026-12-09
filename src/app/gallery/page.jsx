import Gallery from "@/components/Gallery/Gallery";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Celebration Gallery",
  "Celebrate in style at Carnival Castle Private Theatres in Hyderabad. Perfect for birthdays, anniversaries, bride to be, mom to be, baby shower & special events",
  "/gallery",
  true,
);
export default function Page() {
  return <Gallery />;
}
