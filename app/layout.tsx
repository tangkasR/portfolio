import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tangkas Risdianto — Fullstack Web & Mobile Developer",
  description:
    "Portfolio of Tangkas Risdianto, S.Kom — Fullstack Web & Mobile Developer. Next.js, Laravel, Flutter, React Native.",
  authors: [{ name: "Tangkas Risdianto" }],
  openGraph: {
    title: "Tangkas Risdianto — Fullstack Developer",
    description: "Building end-to-end digital products.",
    type: "website",
  },
  icons: {
    icon: "/imglogo.png",
    apple: "/imglogo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
