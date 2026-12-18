import RoyalPageHero from "@/components/Global/RoyalPageHero";
import HomeEnquiryForm from "@/components/Home/EnquiryForm";

export default function Enquiry() {
  const title = "Celebration Enquiry";

  return (
    <>
      <RoyalPageHero title={title} />
      <section
        className={
          "mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10"
        }
      >
        <HomeEnquiryForm />
      </section>
    </>
  );
}
