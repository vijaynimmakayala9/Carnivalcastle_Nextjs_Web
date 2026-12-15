import PageEntryAnimation from "@/components/Global/PageEntryAnimation";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/OurServices/ServiceDetail";
import {
  serviceItems,
  getService,
  servicePath,
} from "@/components/OurServices/servicesData";
import { metadataFor } from "@/lib/seo";
import { site } from "@/data/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceItems.map(({ id }) => ({ slug: id }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const title = `${service.name} in Hyderabad`;
  const base = metadataFor(title, service.description, servicePath(service));
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      locale: "en_IN",
      images: [
        {
          url: service.image || "/images/a2.webp",
          alt: service.alt || "Carnival Castle private theatre",
        },
      ],
    },
    twitter: { ...base.twitter, images: [service.image || "/images/a2.webp"] },
  };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const url = `${site.url}${servicePath(service)}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${service.name} in Hyderabad`,
        description: service.description,
        inLanguage: "en-IN",
        mainEntity: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        url,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        provider: {
          "@type": "Organization",
          "@id": `${site.url}/#organization`,
          name: site.name,
          url: site.url,
        },
        areaServed: { "@type": "City", name: "Hyderabad" },
        ...(service.image
          ? { image: new URL(service.image, site.url).href }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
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
            item: `${site.url}/services`,
          },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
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
      <ServiceDetail service={service} />
      <PageEntryAnimation key={slug} category="services" slug={slug} />
    </>
  );
}
