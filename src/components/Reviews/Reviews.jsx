import HomeCelebrationVideos from "@/components/Home/HomeCelebrationVideos";
import RoyalPageHero from "@/components/Global/RoyalPageHero";
export default function Reviews() {
  const title = "Customer Stories";
  let content;
  content = (
    <>
      <p className="mb-3 text-secondary-text">
        Verified customer review text and testimonial videos were not available
        locally. These are celebration videos from the source, not invented
        reviews.
      </p>
    </>
  );
  return (
    <>
      <RoyalPageHero title={title} />
      <section
        className={
          "mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8" + " py-4 md:py-9"
        }
      >
        {content}
      </section>
      <HomeCelebrationVideos />
    </>
  );
}
