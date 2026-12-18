import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.title}`,
    short_name: SITE_CONFIG.fullName,
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#05050a",
    theme_color: "#05050a",
    icons: [
      { src: "/icon-192.png?v=5", sizes: "192x192", type: "image/png" },
      { src: "/icon.png?v=5", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png?v=5", sizes: "180x180", type: "image/png" },
    ],
  };
}
