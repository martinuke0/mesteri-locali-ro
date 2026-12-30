import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meșteri Locali RO – Găsește instalatori, electricieni, constructori",
  description: "Rezervă rapid meșteri verificați în orașul tău. Soluție pentru deficitul de forță de muncă calificată.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
