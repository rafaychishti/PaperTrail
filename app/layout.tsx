import "@fontsource-variable/roboto/wght.css";
import "@fontsource/caveat/latin-600.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SessionProvider } from "@/components/session";
import { configuredSiteUrl } from "@/lib/env";

const description = "Practise Cambridge-style AS & A Level questions and see exactly where each mark was won or lost. Free notes, AI marking and a tutor that explains.";

export const metadata: Metadata = {
  metadataBase: new URL(configuredSiteUrl() || "http://localhost:3000"),
  title: { default: "PaperTrail: exam practice, marked point by point", template: "%s | PaperTrail" },
  description,
  openGraph: { type: "website", siteName: "PaperTrail", title: "PaperTrail: exam practice, marked point by point", description },
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fbf9f5" }, { media: "(prefers-color-scheme: dark)", color: "#12111c" }] };

const theme = `(function(){var t;try{t=localStorage.getItem("papertrail.theme")}catch(e){}document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
      <body>
        <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-brand px-5 py-3 font-bold text-white focus:translate-y-0">Skip to content</a>
        <SessionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
