import FestivalAnimation from "@/components/Global/FestivalAnimation";
import HomeHero from "./HomeHero";
import HomeCelebrationVideos from "./HomeCelebrationVideos";
import HomeTheatres from "./HomeTheatres";
import HomePackages from "./HomePackages";
import HomeCoupon from "./HomeCoupon";
import HomeBookingJourney from "./HomeBookingJourney";
import HomeOccasions from "./HomeOccasions";
import HomeServices from "./HomeServices";
import HomeGallery from "./HomeGallery";
import HomeCustomerStories from "./HomeCustomerStories";
import HomeBranches from "./HomeBranches";
import HomeFAQs from "./HomeFAQs";
import HomeEnquiry from "./HomeEnquiry";
import VideoTestimonials from "@/components/Global/VideoTestimonials";
import { videoTestimonials } from "@/data/site";
export default function Home() {
  return (
    <>
      <FestivalAnimation />
      <HomeHero />
      <HomeCelebrationVideos />
      <HomeTheatres />
      <HomePackages />
      <HomeCoupon />
      <HomeBookingJourney />
      <HomeOccasions />
      <HomeServices />
      <HomeGallery />
      <VideoTestimonials
        items={videoTestimonials.home}
        title="Celebration stories in motion"
      />
      <HomeCustomerStories />
      <HomeBranches />
      <HomeFAQs />
      <HomeEnquiry />
    </>
  );
}
