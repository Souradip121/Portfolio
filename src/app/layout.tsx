import { TopNav } from "@/components/press/top-nav";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import {
  Courier_Prime,
  Newsreader,
  Roboto_Serif,
  Tiro_Bangla,
} from "next/font/google";
import "./globals.css";

const fontMast = Roboto_Serif({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  variable: "--font-mast",
  display: "swap",
});
const fontBody = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: false,
});
const fontType = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-type",
  display: "swap",
});
const fontBangla = Tiro_Bangla({
  subsets: ["bengali"],
  weight: "400",
  variable: "--font-bangla",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name} · ${DATA.role}`,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name} · ${DATA.role}`,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/press/og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    title: `${DATA.name} · ${DATA.role}`,
    card: "summary_large_image",
    images: ["/press/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#EFE6D2" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-paper font-body text-ink antialiased",
          fontMast.variable,
          fontBody.variable,
          fontType.variable,
          fontBangla.variable
        )}
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
          <TopNav />
          {children}
        </div>
      </body>
    </html>
  );
}
