import type { Metadata } from "next";
import "@fontsource/anton/400.css";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/600.css";
import "@fontsource/permanent-marker/400.css";
import "@fontsource/rubik-spray-paint/400.css";
import "@fontsource/bungee/400.css";
import Boombox from "@/components/Boombox";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Parallax from "@/components/Parallax";
import ProgressBar from "@/components/ProgressBar";
import RevealOnScroll from "@/components/RevealOnScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Street Fest 019 — Cultura de rua em movimento",
  description: "Projeto cultural de Campinas que reúne cultura de rua, arte, esporte e juventudes em encontros e ações na comunidade.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Street Fest 019",
    title: "Street Fest 019 — Cultura de rua em movimento",
    description: "Cultura de rua, arte, esporte e juventudes em movimento em Campinas e região.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Mesma marcação do mockup: o CSS só esconde os blocos de reveal quando há JS. */}
        <script
          dangerouslySetInnerHTML={{ __html: 'document.documentElement.className+=" js";' }}
        />
      </head>
      <body>
        <ProgressBar />
        <Header />
        <main id="topo">{children}</main>
        <Footer />
        <RevealOnScroll />
        <Parallax />
        <Boombox />
      </body>
    </html>
  );
}
