import Profile from "@/components/Profile/Profile";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Customer Profile",
  "Customer Profile at Carnival Castle, Hyderabad.",
  "/profile",
  false,
);
export default function Page() {
  return <Profile />;
}
