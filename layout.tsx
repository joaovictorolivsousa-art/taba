import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TABÁ — Estúdio de marca, produto e conversão digital",
  description:
    "TABÁ é um estúdio de marca, produtos SaaS, landing pages e desenvolvimento web, nascido em São Pedro da Aldeia, Região dos Lagos.",
  keywords: [
    "TABÁ",
    "design São Pedro da Aldeia",
    "branding Região dos Lagos",
    "desenvolvimento SaaS",
    "landing page de conversão",
    "desenvolvimento web Rio de Janeiro",
  ],
  openGraph: {
    title: "TABÁ — Onde ideias diferentes encontram terra firme",
    description:
      "Estúdio de marca, produtos SaaS, landing pages e experiências digitais nascido na Região dos Lagos, RJ.",
    type: "website",
  },
  icons: {
    icon:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23071A19'/%3E%3Cpath d='M4 20 Q10 14 16 20 T28 20' stroke='%237FE7C4' stroke-width='2' fill='none'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${manrope.variable}`}>
      <body className="font-body font-light antialiased">{children}</body>
    </html>
  );
}
