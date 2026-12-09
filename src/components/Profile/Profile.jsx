import RoyalPageHero from "@/components/Global/RoyalPageHero";
import ProfileDemo from "./ProfileDemo";
import Link from "next/link";
export default function Profile() {
  const title = "Customer Profile";
  let content;
  content = <ProfileDemo />;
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
    </>
  );
}
