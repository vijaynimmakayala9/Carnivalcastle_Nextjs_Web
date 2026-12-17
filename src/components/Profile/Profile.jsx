"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";
import LogoLoader from "@/components/Global/LogoLoader";
import RoyalPageHero from "@/components/Global/RoyalPageHero";
import ProfileDemo from "./ProfileDemo";

export default function Profile() {
  const { session, ready } = useBooking();
  const router = useRouter();

  useEffect(() => {
    if (ready && !session?.id) router.replace("/login?return=profile");
  }, [ready, session?.id, router]);

  if (!ready || !session?.id)
    return <LogoLoader label="Checking your session" />;

  return (
    <>
      <RoyalPageHero title="Customer Profile" />
      <section className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-5 md:py-9 lg:px-8">
        <ProfileDemo key={session?.id} />
      </section>
    </>
  );
}
