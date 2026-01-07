import type { Metadata } from "next";
import { Inter, Montserrat, Playfair_Display } from "next/font/google"; // Added Playfair_Display
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UWI Platinum Portfolio - CaribbeanCodeStudios Example",
  description: "A high-end portfolio template for UWI students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${montserrat.variable} ${playfair.variable} antialiased bg-deep-navy text-white selection:bg-electric-blue/30`}
      >
        {children}
      </body>
    </html>
  );
}
