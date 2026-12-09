import FAQs from "@/components/FAQs/FAQs";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Frequently Asked Questions",
  "Celebrate at Carnival Castle Private Theatres in Hyderabad. Perfect for birthdays, anniversaries, love proposals with custom decor, food & privacy. Book now!!",
  "/faqs",
  true,
);
export default function Page() {
  return <FAQs />;
}
