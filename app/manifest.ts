
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Home Task Tracker",
        short_name: "Home Tasks",
        description: "Track and manage household activities.",
        start_url: "/",
        display: "standalone",
        background_color: "#FFF7F5",
        theme_color: "#A35C7A",
        icons: [
            {
                src: "/icons/icon-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/icons/icon-512x512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}