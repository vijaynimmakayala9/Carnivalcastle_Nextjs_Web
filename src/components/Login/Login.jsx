"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { authRequest } from "@/lib/authClient";
import LogoLoader from "@/components/Global/LogoLoader";

export default function Login({ returnTo, earnOnly }) {
  const { dispatch, ready, updateSession, session } = useBooking();
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [wait, setWait] = useState(0);
  const booking = returnTo === "booking";

  useEffect(() => {
    if (session) router.replace(booking ? "/bookingsummary?rewards=1" : "/profile");
  }, [session, booking, router]);

  useEffect(() => {
    if (!wait) return;
    const timer = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  async function submit(action) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const data = await authRequest({ action, phone, code });
      if (action === "send") {
        setDemoCode(data.demoCode || "");
        setSent(true);
        setCode("");
        setWait(60);
      } else {
        updateSession(data.session);
        if (booking && !earnOnly)
          dispatch({
            type: "patch",
            value: { discountMethod: "rewards", coupon: "", rewardPoints: 0 },
          });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!ready || session) return <LogoLoader label="Checking your session" />;
  return (
    <section className="mx-auto max-w-lg px-4 py-14 sm:py-20" data-no-motion>
      <div className="overflow-hidden rounded-3xl border border-default-border bg-brand-white shadow-lg">
        <div className="bg-deep-purple p-6 text-white sm:p-8">
          <FaWhatsapp size={32} className="mb-4 text-light-gold" aria-hidden="true" />
          <h1 className="font-serif text-3xl font-bold">
            {sent ? (demoCode ? "Test sign-in" : "Check WhatsApp") : "Sign in with WhatsApp"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            {sent && demoCode
              ? "Test OTP: " + demoCode + ". No WhatsApp message was sent."
              : sent
              ? "Enter the six-digit code sent to +91 " + phone + ". It expires in 5 minutes."
              : "Enter your mobile number to receive a one-time code on WhatsApp."}
          </p>
        </div>
        <form className="space-y-5 p-6 text-deep-purple sm:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            submit(sent ? "verify" : "send");
          }}>
          <label className="block font-semibold">
            {sent ? "Verification code" : "WhatsApp number"}
            <span className="mt-2 flex items-center gap-3 rounded-xl border border-royal-purple/40 px-4 focus-within:ring-2 focus-within:ring-royal-purple">
              {!sent && <span className="border-r border-default-border pr-3">+91</span>}
              <input
                key={sent ? "otp" : "phone"}
                required
                type={sent ? "text" : "tel"}
                inputMode="numeric"
                autoComplete={sent ? "one-time-code" : "tel-national"}
                pattern={sent ? "[0-9]{6}" : "[6-9][0-9]{9}"}
                placeholder={sent ? "6-digit OTP" : "10-digit mobile number"}
                className="min-w-0 flex-1 bg-transparent py-4 font-normal outline-none"
                value={sent ? code : phone}
                disabled={busy}
                onChange={(event) => {
                  const digits = event.target.value.replace(/\D/g, "");
                  if (sent) setCode(digits.slice(0, 6));
                  else setPhone(digits.replace(/^91(?=\d{10}$)/, "").slice(0, 10));
                }}
              />
            </span>
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="cc-gold-button w-full justify-center disabled:opacity-60">
            {busy ? "Please wait..." : sent ? "Verify and sign in" : "Send WhatsApp OTP"}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          {sent && (
            <div className="flex flex-wrap justify-between gap-3 text-sm font-semibold">
              <button type="button" disabled={busy} onClick={() => {
                setSent(false);
                setError("");
                setCode("");
              }}>Change number</button>
              <button type="button" disabled={busy || wait > 0}
                onClick={() => submit("send")} className="disabled:opacity-60">
                {wait ? "Resend in " + wait + "s" : "Resend OTP"}
              </button>
            </div>
          )}
          <Link className="block text-center text-sm underline underline-offset-4"
            href={booking ? "/bookingsummary" : "/"}>
            Continue without signing in
          </Link>
        </form>
      </div>
    </section>
  );
}
