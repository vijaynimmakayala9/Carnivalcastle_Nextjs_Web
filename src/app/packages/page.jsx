import Packages from "@/components/Packages/Packages";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Celebration Packages",
  "Celebration Packages at Carnival Castle, Hyderabad.",
  "/packages",
  true,
);
export default function Page() {
  return <Packages />;
}
