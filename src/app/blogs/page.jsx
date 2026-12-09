import Blogs from "@/components/Blogs/Blogs";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Celebration Blogs",
  "Celebration Blogs at Carnival Castle, Hyderabad.",
  "/blogs",
  false,
);
export default function Page() {
  return <Blogs />;
}
