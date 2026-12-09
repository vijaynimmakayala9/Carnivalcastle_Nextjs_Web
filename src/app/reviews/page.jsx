import Reviews from "@/components/Reviews/Reviews";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Customer Stories",
  "Customer Stories at Carnival Castle, Hyderabad.",
  "/reviews",
  false,
);
export default function Page() {
  return <Reviews />;
}
