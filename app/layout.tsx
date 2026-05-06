import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Displyn — You know what to do.",
  description: "Displyn tracks what you actually do, not what you planned to. Meet Nyla, the AI that reflects the truth.",
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
  openGraph: {
    title: "Displyn — Accountability that holds.",
    description: "Meet Nyla. The AI that won't let you lie to yourself.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;700;800&family=DM+Mono:wght@300;400;500&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
