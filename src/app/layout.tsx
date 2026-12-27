import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Overpass_Mono } from "next/font/google";
import { eventMeta } from "@/config/hackathon";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const overpassMono = Overpass_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-overpass-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#011523",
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
      className={`${spaceGrotesk.variable} ${overpassMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#011523] font-sans text-[#F1F7FC] antialiased selection:bg-[#E0BE53] selection:text-[#011523]">
        {children}
      </body>
    </html>
  );
}
