import type { Metadata, Viewport } from "next";
import { Newsreader, Inter, JetBrains_Mono } from "next/font/google";
import { eventMeta } from "@/config/hackathon";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0c1f30",
  colorScheme: "light",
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
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#f6f8fa] font-sans text-[#0f1d2a] antialiased selection:bg-[#0b5b8a]/15 selection:text-[#0c1f30]">
        {children}
      </body>
    </html>
  );
}
