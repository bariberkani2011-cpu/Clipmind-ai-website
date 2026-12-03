import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
const display = Sora({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "ClipMind AI — Turn long videos into Shorts automatically",
  description: "Paste a YouTube link or upload a video. ClipMind AI finds the best moments, reframes to 9:16 and adds subtitles.",
  applicationName: "ClipMind AI",
  authors: [{ name: "Bari Berkani" }],
  creator: "Bari Berkani",
  openGraph: { title: "ClipMind AI", description: "Turn long videos into Shorts automatically.", type: "website" },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body className="font-sans antialiased">{children}</body></html>;
}
