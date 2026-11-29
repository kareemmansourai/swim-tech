import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Montserrat, Aref_Ruqaa } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-montserrat",
});

const aref = Aref_Ruqaa({
  subsets: ["arabic", "latin"],
  weight: ["700"],
  variable: "--font-aref",
});

export const metadata: Metadata = {
  title: "SWIMTECH | Smart Swimming & Sports Technology Platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${plex.variable} ${montserrat.variable} ${aref.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
