import OurServices from "@/components/OurServices/OurServices";
import {
  serviceItems,
  serviceTitle,
  serviceDescription,
  servicePath,
} from "@/components/OurServices/servicesData";
import { metadataFor } from "@/lib/seo";
import { site } from "@/data/site";
const canonical = `${site.url}/services`;
const image = {
  url: "/images/a2.webp",
  width: 1400,
  height: 933,
  alt: "Carnival Castle private theatre in Hyderabad",
};
const base = metadataFor(serviceTitle, serviceDescription, "/services", true);
export const metadata = {
  ...base,
  openGraph: { ...base.openGraph, locale: "en_IN", images: [image] },
  twitter: { ...base.twitter, images: [image.url] },
};
export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        telephone: site.phone,
        logo: `${site.url}/images/logo.webp`,
        sameAs: [site.instagram],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: serviceTitle,
        description: serviceDescription,
        inLanguage: "en-IN",
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
        mainEntity: { "@id": `${canonical}#services` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${site.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Our Services",
            item: canonical,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${canonical}#services`,
        name: "Carnival Castle services",
        numberOfItems: serviceItems.length,
        itemListElement: serviceItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            "@id": `${site.url}${servicePath(item)}#service`,
            url: `${site.url}${servicePath(item)}`,
            name: item.name,
            serviceType: item.name,
            description: item.description,
            provider: { "@id": `${site.url}/#organization` },
            areaServed: { "@type": "City", name: "Hyderabad" },
            ...(item.image ? { image: `${site.url}${item.image}` } : {}),
          },
        })),
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <OurServices />
    </>
  );
}
