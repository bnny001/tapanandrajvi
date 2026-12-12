import { Cormorant_Garamond, Montserrat, Cinzel, Cinzel_Decorative } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--nf-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sans = Montserrat({
  variable: "--nf-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Engraved capitals, like the dates & venues on the invitation
const caps = Cinzel({
  variable: "--nf-caps",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Decorative display face for names & event titles
const script = Cinzel_Decorative({
  variable: "--nf-script",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata = {
  title: "Tapan weds Rajvi",
  description: "Itinerary, venues & dining for the wedding celebrations of Tapan & Rajvi · ITC Mementos, Udaipur.",
  appleWebApp: { capable: true, title: "Tapan & Rajvi", statusBarStyle: "black-translucent" },
};

export const viewport = {
  themeColor: "#6a0a0c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${caps.variable} ${script.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
