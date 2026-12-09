import { blogs } from "@/data/blogs";
import { metadataFor } from "@/lib/seo";
import BlogsDetail from "@/components/BlogsDetail/BlogsDetail";
export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = blogs.find((b) => b.slug === slug);
  return b
    ? metadataFor(
        b.title,
        "Archived article unavailable in this preview.",
        "/blogs/" + slug,
        false,
      )
    : {};
}
export default function Page(props) {
  return <BlogsDetail {...props} />;
}
