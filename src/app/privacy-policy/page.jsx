import PrivacyPolicy from "@/components/PrivacyPolicy/PrivacyPolicy";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Privacy Policy",
  "Privacy Policy at Carnival Castle, Hyderabad.",
  "/privacy-policy",
  false,
);
export default function Page() {
  return <PrivacyPolicy />;
}
