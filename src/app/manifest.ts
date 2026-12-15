import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zafpan: Panama Relocation & Immigration Services", short_name: "Zafpan", start_url: "/", display: "standalone",
    background_color: "#f5f1ea", theme_color: "#0b1f3a",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
