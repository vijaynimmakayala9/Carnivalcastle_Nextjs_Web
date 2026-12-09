import CakesComponent from "@/components/CakesComponent/CakesComponent";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/cakescomponent",
  false,
);
export default function Page() {
  return <CakesComponent />;
}
