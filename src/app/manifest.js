// Lets guests add the invitation to their home screen as an app
export default function manifest() {
  return {
    name: "Tapan weds Rajvi · Udaipur",
    short_name: "Tapan & Rajvi",
    description: "Itinerary, venues & dining for the wedding celebrations of Tapan & Rajvi · ITC Mementos, Udaipur.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#2a0305",
    theme_color: "#6a0a0c",
    categories: ["lifestyle", "events"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
