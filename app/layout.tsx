import type { Metadata } from "next";
import { Geist_Mono, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import { BASE_PATH, SITE } from "@/lib/site";
import "./globals.css";

const satoshi = localFont({
  variable: "--font-satoshi",
  display: "swap",
  src: [
    { path: "./fonts/satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/satoshi-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/satoshi-900.woff2", weight: "900", style: "normal" },
  ],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.liveUrl),
  title: "Four practices. One studio. — Nexlevr services section rebuild",
  description:
    "A from-scratch Next.js and Tailwind rebuild of the Nexlevr services section: four practices, one studio. Built for the Nexlevr AI-Native Full-Stack internship, Quest 01.",
  icons: {
    icon: `${BASE_PATH}/nexlevr-symbol.png`,
  },
  openGraph: {
    title: "Four practices. One studio. — Nexlevr services rebuild",
    description:
      "A from-scratch Next.js and Tailwind rebuild of the Nexlevr services section.",
    type: "website",
    url: SITE.liveUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
