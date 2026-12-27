import type { Metadata, Viewport } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import { eventMeta } from "@/config/hackathon";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(eventMeta.siteUrl),
  title: {
    default: `${eventMeta.name} | ${eventMeta.organizer}`,
    template: `%s | ${eventMeta.name}`,
  },
  description: eventMeta.subheadline,
  keywords: [
    "COMSYS Hackathon 2027",
    "COMSYS Educational Trust",
    "COMSYS Conference",
    "Image Dehazing Classification Hackathon",
    "ML DL Hackathon India",
    "Kolkata Academic Hackathon",
  ],
  authors: [{ name: eventMeta.organizer }],
  creator: eventMeta.organizer,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: eventMeta.siteUrl,
    siteName: eventMeta.name,
    title: `${eventMeta.name} — ${eventMeta.motto}`,
    description: eventMeta.subheadline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${eventMeta.name} — ${eventMeta.motto}`,
    description: eventMeta.subheadline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#09090B] font-sans text-[#FAFAFA] antialiased selection:bg-[#E0BE53] selection:text-[#09090B]">
        {children}
      </body>
    </html>
  );
}
