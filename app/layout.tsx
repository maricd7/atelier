import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./glasnije.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
});

const geist = Geist({
  variable: "--font-text",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Glasnije | Full service brand studio",
  description:
    "Brand strategija, vizuelni identitet, digitalni dizajn i produkcija sadržaja.",
  openGraph: {
    title: "Glasnije | Full service brand studio",
    description:
      "Brand strategija, vizuelni identitet, digitalni dizajn i produkcija sadržaja.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bs" className={`${bricolage.variable} ${geist.variable}`}>
      <body>{children}</body>
    </html>
  );
}
