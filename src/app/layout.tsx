import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Salut — Oasis créative francophone",
  description:
    "Un cocon numérique pour dire salut au monde, cultiver la curiosité et nourrir ton énergie créative au quotidien.",
  metadataBase: new URL("https://agentic-aa38e80c.vercel.app"),
  openGraph: {
    title: "Salut — Oasis créative francophone",
    description:
      "Rejoins un espace chaleureux qui mélange français, créativité et communauté.",
    url: "https://agentic-aa38e80c.vercel.app",
    siteName: "Salut",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salut — Oasis créative francophone",
    description:
      "Une bulle créative en français pour explorer, rencontrer et rayonner.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
