import { site } from "@/data/site";
export function metadataFor(title, description, path, index = true) {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index, follow: index },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      images: [
        { url: "/images/a2.webp", alt: "Carnival Castle celebration theatre" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/a2.webp"],
    },
  };
}
