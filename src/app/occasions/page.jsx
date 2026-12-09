import Occasions from "@/components/Occasions/Occasions";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Celebration Occasions in Hyderabad",
  "Explore private theatre celebrations for every occasion.",
  "/occasions",
);
export default function Page() {
  return <Occasions />;
}
