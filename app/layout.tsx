import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "StoryKit 14K | Biblioteca visual para Stories",
  description:
    "Mais de 14 mil figurinhas organizadas para criar Stories com mais ritmo, presença e consistência.",
  openGraph: {
    title: "Story bom não precisa começar do zero.",
    description:
      "Abra o StoryKit: uma biblioteca com mais de 14 mil atalhos visuais para o Instagram.",
    type: "website",
    images: [{ url: "/og.png", width: 1672, height: 941, alt: "StoryKit — mais de 14 mil figurinhas para Stories" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "StoryKit 14K",
    description: "Story bom não precisa começar do zero.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${dmSans.variable} ${fraunces.variable}`}>{children}</body>
    </html>
  );
}
