import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLive, siteUrl } from "@/lib/company";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: "600" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "BGV",
  // Search engines stay out until the public address is set. See README.
  robots: isLive ? undefined : { index: false, follow: false },
};

// Every page is ready-made HTML, and an address that does not exist gets a real 404.
export const ensureStatic = "navigation";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${interTight.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
