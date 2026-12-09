import About from "@/components/About/About";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "About Carnival Castle",
  "Experience the magic of private theatre for your celebrations. Create unforgettable moments with exclusive screenings and personalized service just for you",
  "/about",
  true,
);
export default function Page() {
  return <About />;
}
