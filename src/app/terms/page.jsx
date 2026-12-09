import Terms from "@/components/Terms/Terms";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Terms & Conditions",
  "Terms & Conditions at Carnival Castle, Hyderabad.",
  "/terms",
  false,
);
export default function Page() {
  return <Terms />;
}
