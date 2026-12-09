import BasicPlan from "@/components/BasicPlan/BasicPlan";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/basicplan",
  false,
);
export default function Page() {
  return <BasicPlan />;
}
