import type { Metadata, Viewport } from "next";
import { Geist_Mono, Freckle_Face, Playpen_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppHeader } from "@/components/layout/AppHeader";
import { MobileBottomNavigation } from "@/components/layout/MobileBottomNavigation";
import { Footer } from "@/components/layout/Footer";
import { OfflineBanner } from "@/components/shared/OfflineBanner";

const playpenSans = Playpen_Sans({
  variable: "--font-playpen-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const freckleFace = Freckle_Face({
  variable: "--font-freckle-face",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luckynumbersresults.example.com"),
  title: {
    default: "LuckyNumbersResults — Latest Lottery Results, Instantly",
    template: "%s | LuckyNumbersResults",
  },
  description:
    "Check the latest Lotto, PowerBall, UK49s, and Daily Lotto results from South Africa and the UK the moment they're published. Fast, clear, and always up to date.",
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: "LuckyNumbersResults",
    title: "LuckyNumbersResults — Latest Lottery Results, Instantly",
    description:
      "Check the latest Lotto, PowerBall, UK49s, and Daily Lotto results from South Africa and the UK the moment they're published.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LuckyNumbersResults — Latest Lottery Results, Instantly",
    description:
      "Check the latest Lotto, PowerBall, UK49s, and Daily Lotto results from South Africa and the UK the moment they're published.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#141824" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playpenSans.variable} ${geistMono.variable} ${freckleFace.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            <TooltipProvider delay={200}>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
              >
                Skip to content
              </a>
              <OfflineBanner />
              <AppHeader />
              <main id="main-content" className="flex-1 pb-20 md:pb-0">
                {children}
              </main>
              <Footer />
              <MobileBottomNavigation />
            </TooltipProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
