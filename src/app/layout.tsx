import type { Metadata } from "next";
import { Inter, Archivo } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Hub Plumbing & Mechanical | NYC's Red Carpet Plumbers — Manhattan Master Plumber",
  description:
    "Hub Plumbing & Mechanical delivers Red Carpet Service plumbing & heating across NYC. Licensed Master Plumber, 24/7 emergency repairs, water heaters, leak detection & more. Call 212-929-3781.",
  keywords: [
    "NYC plumber",
    "Manhattan master plumber",
    "emergency plumbing NYC",
    "Hub Plumbing",
    "West Village plumber",
    "water heater repair NYC",
    "heating service Manhattan",
  ],
  openGraph: {
    title: "Hub Plumbing & Mechanical | NYC's Red Carpet Plumbers",
    description:
      "Setting the standard in the service industry. Licensed NYC Master Plumber delivering Red Carpet Service to homes & businesses.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
