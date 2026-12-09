import PaymentSuccess from "@/components/PaymentSuccess/PaymentSuccess";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Booking preview",
  "Frontend-only Carnival Castle booking preview.",
  "/payment-success",
  false,
);
export default function Page() {
  return <PaymentSuccess />;
}
