import type { Metadata } from "next";
import Script from "next/script";
import { Figtree, Karla, DM_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { MaxWidthWrapper } from "@/components/layout/max-width-wrapper";
import { SITE_URL } from "@/lib/site";

// --------- FONTS ---------
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-logo",
});

const fontLogo = dmMono;
const fontMono = dmMono;

const fontDisplay = Figtree({
  subsets: ["latin"],
  variable: "--font-display",
});

const fontSans = Karla({
  subsets: ["latin"],
  variable: "--font-sans",
});

// --------- METADATA ---------
const title = "Arman Radmanesh";
const description =
  "Arman Radmanesh builds AI agents and the benchmarks that test whether they work. Graduate student in data science at the University of Oklahoma.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${title}` },
  description,
  keywords: [
    "Arman Radmanesh",
    "AI agents",
    "Agentic AI",
    "LLM evaluation",
    "Benchmarks",
    "Vision-language models",
    "Machine learning",
    "Data science",
    "University of Oklahoma",
  ],
  // Titles and descriptions are left out so that each page uses its own.
  openGraph: {
    siteName: title,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    site: "@ArmanRadmanesh",
    creator: "@ArmanRadmanesh",
    card: "summary",
  },
};

// --------- LAYOUT ---------
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable} ${fontLogo.variable}
          font-sans bg-zinc-50 selection:bg-zinc-200 dark:bg-zinc-900 dark:selection:bg-zinc-700 scroll-smooth antialiased min-h-dvh flex flex-col`}
      >
        {/* No data-blockingmode="auto": it can block this site's own bundled code.
            Any script that sets non-essential cookies must wait for consent itself. */}
        {process.env.NODE_ENV === "production" && (
          <Script
            id="Cookiebot"
            src="https://consent.cookiebot.com/uc.js"
            data-cbid="f8b674bf-5bc2-47fe-a487-127798ffaa2f"
            strategy="beforeInteractive"
          />
        )}
        <ThemeProvider
          enableSystem
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1 min-h-0">
            <MaxWidthWrapper>{children}</MaxWidthWrapper>
          </main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
