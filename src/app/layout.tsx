import type { Metadata, Viewport } from "next";
import { EB_Garamond, Nunito_Sans } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { CallNicole } from "@/components/CallNicole";
import { FindHomeBand } from "@/components/FindHomeBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HomeAndConstructionBusinessJsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

const nunito = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Pine Hill Building Co. | Available Homes in Lititz & Lancaster County",
    template: "%s | Pine Hill Building Co.",
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.phbchomes.com/wp-content/uploads/2021/06/A-exterior-1-photoshopped-1600x860.jpg",
        width: 1600,
        height: 860,
        alt: "Pine Hill Building Co. home exterior",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#34453A",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${garamond.variable}`}
      suppressHydrationWarning
    >
      <head>
        <HomeAndConstructionBusinessJsonLd />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-background font-sans text-foreground antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <FindHomeBand />
        <Footer />
        <div className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[45] flex items-center justify-between px-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))]">
          <div className="pointer-events-auto">
            <BackToTop />
          </div>
          <div className="pointer-events-auto">
            <CallNicole />
          </div>
        </div>
      </body>
    </html>
  );
}
