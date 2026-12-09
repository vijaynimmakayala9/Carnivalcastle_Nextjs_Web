import RefundPolicy from "@/components/RefundPolicy/RefundPolicy";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Refund Policy",
  "Refund Policy at Carnival Castle, Hyderabad.",
  "/refund-policy",
  false,
);
export default function Page() {
  return <RefundPolicy />;
}
