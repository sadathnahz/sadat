import type { Metadata, Viewport } from "next";
import { Caveat, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Cursor } from "@/components/Cursor";
import { Dock } from "@/components/Dock";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { BootLoader, bootScript } from "@/components/BootLoader";
import { BookingModal } from "@/components/BookingModal";
import { Providers } from "@/components/Providers";
import { themeScript } from "@/components/theme";
import { person, seo } from "@/content/site";
import { pageMetadata, siteOrigin } from "@/lib/meta";
import "./globals.css";

// Primary typeface: Allo by Josh Puckett (SIL OFL 1.1), self-hosted from app/fonts/allo.
// Static "Text" cuts; the site only uses 400 and 500.
const allo = localFont({
  variable: "--font-allo",
  display: "swap",
  src: [
    { path: "./fonts/allo/Allo-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/allo/Allo-Medium.woff2", weight: "500", style: "normal" },
  ],
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Handwritten accent (wordmark + sign-off). PLACEHOLDER until Sadath's real signature SVG exists.
const hand = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["500"] });

/**
 * Share metadata (og:*, twitter:*, canonical) comes from lib/meta.ts. `metadataBase` is the origin
 * this build is actually served from (Netlify/Vercel env), falling back to person.siteUrl.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin()),
  ...pageMetadata({ description: seo.description, path: "/" }),
  title: { default: seo.title, template: `%s · ${person.name}` },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f8f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={person.defaultTheme === "light" ? "light" : "dark"}
      suppressHydrationWarning
      className={`${allo.variable} ${geistMono.variable} ${hand.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh">
        <BootLoader />
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-ink px-3 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Effects />
          <Dock />
          <BookingModal />
          <Cursor />
        </Providers>
      </body>
    </html>
  );
}
