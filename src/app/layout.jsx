import ScrollReveal from "@/components/Global/ScrollReveal";
import { FestivalProvider } from "@/context/FestivalContext";
import { FestivalPage } from "@/components/Global/FestivalExperience";
import "./globals.css";
import Header from "@/components/Global/Header";
import Footer from "@/components/Global/Footer";
import { CursorFollower } from "@/components/Global/Animations";
import { BookingProvider } from "@/context/BookingContext";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { FaWhatsapp } from "react-icons/fa";
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Carnival Castle | Private Theatres in Hyderabad",
    template: "%s | Carnival Castle",
  },
  description:
    "Explore private theatre celebrations, packages and venues in Hyderabad.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen pb-[calc(76px+env(safe-area-inset-bottom))] xl:pb-0 bg-light-surface font-sans text-primary-text antialiased selection:bg-light-gold selection:text-deep-purple">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-luxury-gold focus:p-4"
        >
          Skip to content
        </a>
        <FestivalProvider>
          <BookingProvider>
            <Header />
            <FestivalPage>{children}</FestivalPage>
            <Footer />
          </BookingProvider>
        </FestivalProvider>
        <ScrollReveal />
        <CursorFollower />
        <a
          href={site.whatsapp}
          aria-label="Contact Carnival Castle on WhatsApp"
          className="fixed bottom-[calc(88px+env(safe-area-inset-bottom))] right-4 xl:bottom-5 xl:right-5 z-30 grid size-12 place-items-center rounded-full bg-green-700 text-white-text shadow-lg ring-2 ring-luxury-gold hover:bg-deep-purple"
        >
          <FaWhatsapp size={24} />
        </a>
      </body>
    </html>
  );
}
