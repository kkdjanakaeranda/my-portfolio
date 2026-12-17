import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Janaka Eranda | Full Stack Developer & AI Engineer",
    short_name: "Janaka Eranda",
    description:
      "Portfolio of Janaka Eranda, a Full Stack Developer & AI Engineer from Sri Lanka building modern web apps, AI-powered solutions, and IoT systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
