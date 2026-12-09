import Home from "@/components/Home/Home";
import { metadataFor } from "@/lib/seo";
import { site } from "@/data/site";
export const metadata = metadataFor(
  "Private Theatre Celebrations in Hyderabad",
  "Explore private theatre celebrations for birthdays, anniversaries and proposals in Hyderabad.",
  "/",
);
export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": site.url + "/#organization",
    name: site.name,
    url: site.url,
    telephone: site.phone,
    logo: site.url + "/images/logo.webp",
    sameAs: [site.instagram],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <Home />
    </>
  );
}
