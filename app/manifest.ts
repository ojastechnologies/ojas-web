import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ojas Technologies",
    short_name: "Ojas Tech",
    description:
      "Software engineering, dedicated .NET/React/MAUI/Azure teams, easyShram SaaS, and production AI & RAG pipelines from Kathmandu, Nepal.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F8FD",
    theme_color: "#1669B2",
    icons: [
      {
        src: "/img/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
