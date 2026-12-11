import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AGRIPROSPÈRE",
  description: "Agriculture, immobilier, investissement et partenariats stratégiques.",
  icons: { icon: "/brand/agriprospere-logo.webp" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
