import { site } from "../data/site.js";

export default function robots() {
  const baseUrl = site.url.replace(/\/+$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
