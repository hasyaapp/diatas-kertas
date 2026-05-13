import type { Metadata } from "next";
import localFont from "next/font/local";
import { Gochi_Hand } from "next/font/google";
import "./globals.css";

const canvaSans = localFont({
  src: [
    {
      path: "../fonts/Canva Sans Display Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Canva Sans Display Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/Canva Sans Display Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-canva-sans",
  display: "swap",
});

const gochiHand = Gochi_Hand({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Hasya — Portofolio Desainer Canva",
  description:
    "Portofolio interaktif Hasya, desainer grafis Canva. Jelajahi karya-karya desain dalam format buku sketsa 3D yang unik.",
  openGraph: {
    title: "Hasya — Portofolio Desainer Canva",
    description:
      "Jelajahi karya-karya desain Hasya dalam format buku sketsa 3D yang interaktif dan unik.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${canvaSans.variable} ${gochiHand.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
