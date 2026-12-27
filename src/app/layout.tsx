import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import { eventMeta } from "@/config/hackathon";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090909",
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
    "Image Dehazing Classification",
    "Computer Vision Hackathon India",
    "Kolkata Academic Hackathon",
  ],
  authors: [{ name: eventMeta.organizer }],
  creator: eventMeta.organizer,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: eventMeta.siteUrl,
    siteName: eventMeta.name,
    title: `${eventMeta.name} — See through the haze`,
    description: eventMeta.subheadline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${eventMeta.name} — See through the haze`,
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#090909] font-sans text-[#F5F3EE] antialiased selection:bg-[#E8BD54] selection:text-[#090909]">
        {children}
      </body>
    </html>
  );
}
