
import { publicRoutes } from "../lib/routes.js";
import { site } from "../data/site.js";
import { serviceItems } from "../components/OurServices/servicesData.js";

export default function sitemap() {
  const baseUrl = site.url.replace(/\/+$/, "");
  const serviceRoutes = serviceItems.map(({ id }) => `/services/${id}`);
  const routes = [...new Set([...publicRoutes, ...serviceRoutes])];

  return routes.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/services" ? 0.9 : 0.8,
  }));
}
