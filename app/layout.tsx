import type React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codenames - Assistant de Jeu",
  description: "Application d'aide pour le jeu de société Codenames",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link
          rel="stylesheet"
          href="https://use.typekit.net/lii4lmq.css"
        ></link>
        <link
          rel="stylesheet"
          href="https://use.typekit.net/lii4lmq.css"
        ></link>
      </head>
      <body className={`font-secondary antialiased bg-secondary`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
