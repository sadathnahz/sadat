import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import { Dock } from "@/components/Dock";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Providers } from "@/components/Providers";
import { ResumeDialog } from "@/components/ResumeDialog";
import { themeScript } from "@/components/theme";
import { person, seo } from "@/content/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Handwritten accent (wordmark + sign-off). PLACEHOLDER until Sadath's real signature SVG exists.
const hand = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["500"] });

export const metadata: Metadata = {
  metadataBase: new URL(person.siteUrl),
  title: { default: seo.title, template: `%s · ${person.name}` },
  description: seo.description,
  openGraph: { title: seo.title, description: seo.description, url: "/", siteName: person.name, type: "website" },
  twitter: { card: "summary_large_image", creator: "@Sadathn_" },
  alternates: { canonical: "/" },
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
      className={`${geistSans.variable} ${geistMono.variable} ${hand.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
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
          <Dock />
          <ResumeDialog />
        </Providers>
      </body>
    </html>
  );
}
