import Login from "@/components/Login/Login";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Sign in",
  "Sign in with a WhatsApp verification code",
  "/login",
  false,
);
export default async function Page({ searchParams }) {
  const p = await searchParams;
  return (
    <Login
      returnTo={p?.return === "booking" ? "booking" : "profile"}
      earnOnly={p?.earn === "1"}
    />
  );
}
