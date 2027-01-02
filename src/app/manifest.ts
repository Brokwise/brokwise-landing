import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Brokwise — Verified Real Estate Broker Network",
    short_name: "Brokwise",
    description:
      "India's verified network for real estate brokers. Connect, share requirements, and close deals with 100% contact protection.",
    start_url: "/",
    display: "standalone",
    background_color: "#060D18",
    theme_color: "#060D18",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
