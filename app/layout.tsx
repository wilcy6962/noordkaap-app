import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "De Club — Noordkaap 2026",
  description: "Met de Peugeot 205 naar het einde van Europa. Juni 2026.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="paper-bg">{children}</body>
    </html>
  );
}
