import AddOnsComponent from "@/components/AddOnsComponent/AddOnsComponent";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/addonscomponent",
  false,
);
export default function Page() {
  return <AddOnsComponent />;
}
