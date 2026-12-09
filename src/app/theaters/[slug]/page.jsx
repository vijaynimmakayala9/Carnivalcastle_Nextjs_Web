import { theaters } from "@/data/site";
import { metadataFor } from "@/lib/seo";
import TheatersDetail from "@/components/TheatersDetail/TheatersDetail";
export function generateStaticParams() {
  return theaters.map((t) => ({ slug: t.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = theaters.find((t) => t.slug === slug);
  return t
    ? metadataFor(
        t.name,
        "Explore this Carnival Castle theatre theme in Hyderabad. Confirm details with the venue.",
        "/theaters/" + slug,
        false,
      )
    : {};
}
export default function Page(props) {
  return <TheatersDetail {...props} />;
}
