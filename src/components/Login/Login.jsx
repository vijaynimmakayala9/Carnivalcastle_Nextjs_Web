"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useBooking } from "@/context/BookingContext";
import { previewAccounts } from "@/data/rewards";
import LogoLoader from "@/components/Global/LogoLoader";
import { UserRound, ArrowRight } from "lucide-react";
export default function Login({ returnTo, earnOnly }) {
  const { dispatch, ready } = useBooking(),
    router = useRouter();
  if (!ready) return <LogoLoader label="Preparing account preview" />;
  return (
    <section className="mx-auto max-w-xl px-3 py-5 space-y-3" data-no-motion>
      <div className="cc-booking-hero">
        <UserRound size={30} />
        <div>
          <span className="cc-eyebrow">CARNIVAL CASTLE</span>
          <h1>Welcome back</h1>
          <p>Continue with an account preview</p>
        </div>
      </div>
      <p className="cc-demo-note">
        Select a fictional account to test sign-in and rewards. No passwords,
        OTPs or real authentication are collected. Your booking selections are
        preserved.
      </p>
      {previewAccounts.map((a) => (
        <button
          key={a.id}
          className="cc-discount-choice w-full text-left"
          onClick={() => {
            dispatch({ type: "account", id: a.id });
            if (returnTo === "booking" && !earnOnly)
              dispatch({
                type: "patch",
                value: {
                  discountMethod: "rewards",
                  coupon: "",
                  rewardPoints: 0,
                },
              });
            router.replace(
              returnTo === "booking" ? "/bookingsummary?rewards=1" : "/profile",
            );
          }}
        >
          <UserRound size={24} />
          <span className="flex-1">
            <b>{a.name}</b>
            <small className="block">
              {a.id === "returning"
                ? "Existing reward balance"
                : "Earn points on your first successful preview"}
            </small>
          </span>
          <ArrowRight size={18} />
        </button>
      ))}
      <Link
        className="underline text-sm"
        href={returnTo === "booking" ? "/bookingsummary" : "/profile"}
      >
        Continue without signing in
      </Link>
    </section>
  );
}
