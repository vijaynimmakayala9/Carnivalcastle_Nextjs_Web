import PageEntryAnimation from "@/components/Global/PageEntryAnimation";
import { notFound } from "next/navigation";
import OccasionDetail from "@/components/Occasions/OccasionDetail";
import { occasions } from "@/data/site";
import { metadataFor } from "@/lib/seo";
const titles = {
  birthday: "Birthday Celebrations",
  anniversary: "Anniversary Celebrations",
  proposals: "Romantic Proposals",
  kids: "Kids Birthday Parties",
  "bride-to-be": "Bride to Be Celebrations",
};
export const dynamicParams = false;
export function generateStaticParams() {
  return occasions.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const occasion = occasions.find((o) => o.slug === slug);
  if (!occasion) notFound();
  return metadataFor(
    `${titles[slug] || occasion.name + " Celebrations"} in Hyderabad`,
    occasion.description,
    `/occasions/${slug}`,
  );
}
export default async function Page({ params }) {
  const { slug } = await params;
  const occasion = occasions.find((o) => o.slug === slug);
  if (!occasion) notFound();
  return (
    <>
      <OccasionDetail occasion={occasion} />
      <PageEntryAnimation key={slug} category="occasions" slug={slug} />
    </>
  );
}
