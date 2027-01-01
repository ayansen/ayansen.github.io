import type { MetadataRoute } from "next"
import { siteUrl } from "@/content/profile"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/experience/", "/principles/"].map((path) => ({ url: siteUrl + path }))
}
