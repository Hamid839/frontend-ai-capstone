import type { MetadataRoute } from "next";

const productionUrl = "https://hamid-shoukat.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/work",
    "/notes",
    "/chat",
    "/contact",
    "/experience",
    "/playground",
    "/playground/buttons",
    "/health",
  ].map((path) => ({
    url: `${productionUrl}${path}`,
  }));
}
