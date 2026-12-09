import UnifiedBooking from "@/components/Global/UnifiedBooking";
export const metadata = {
  title: "Customer details",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <UnifiedBooking index={2} />;
}
