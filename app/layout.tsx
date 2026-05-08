import type { Metadata } from "next";
import { Lora, Inter, Caveat } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "The Blue Door Cafe — Healthy Breakfast & Bowls · Khan Market, Delhi",
  description:
    "Khan Market's earliest breakfast spot. Eggs Benedict, French crepes, healthy bowls. Open from 7:30 AM, 7 days a week. Inside Passage Art Gallery.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable} ${caveat.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
