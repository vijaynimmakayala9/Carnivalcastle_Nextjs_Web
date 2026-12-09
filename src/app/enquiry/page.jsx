import Enquiry from "@/components/Enquiry/Enquiry";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Celebration Enquiry",
  "Experience perfect venue for Birthday surprises, Anniversary surprises, Bride to Be celebrations, Mom To Be, Baby Shower etc with Ultra HD and Dolby Atmos Sound",
  "/enquiry",
  true,
);
export default function Page() {
  return <Enquiry />;
}
