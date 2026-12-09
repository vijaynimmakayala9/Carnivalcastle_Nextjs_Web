import { Phone, MessageCircle, Crown } from "lucide-react";
import { site } from "@/data/site";
import RoyalPageHero from "@/components/Global/RoyalPageHero";
import EnquiryForm from "./EnquiryForm";
import Link from "next/link";
export default function Enquiry() {
  const title = "Celebration Enquiry";
  let content;
  content = <EnquiryForm />;
  return (
    <>
      <RoyalPageHero title={title} />
      <section
        className={
          "mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-8" + " py-4 md:py-9"
        }
      >
        <div
          data-scroll-reveal="fade"
          className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]"
        >
          {content}
          <aside className="royal-contact-ticket self-start rounded-2xl p-3 text-white">
            <Crown className="mb-3 text-light-gold" />
            <h2
              data-scroll-reveal="up"
              className="font-serif text-2xl font-bold"
            >
              Talk to our team
            </h2>
            <p className="mt-2 text-sm text-light-gold">
              Plan your celebration directly with Carnival Castle.
            </p>
            <a
              className="mt-4 flex items-center gap-2 rounded-xl bg-luxury-gold p-3 font-bold text-deep-purple"
              href={"tel:" + site.phone}
            >
              <Phone size={18} /> Call us
            </a>
            <a
              className="mt-2 flex items-center gap-2 rounded-xl border border-light-gold p-3 font-bold"
              href={site.whatsapp}
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
