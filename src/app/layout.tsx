import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vaynian Speedway — Feel the Speed. Own the Track.",
  description:
    "Experience the ultimate go-karting adventure at Vaynian Speedway. Go Karting, ATV, Shooting, Racing Simulator, Paintball and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${inter.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
