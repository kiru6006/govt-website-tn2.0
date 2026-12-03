import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Noto_Sans_Tamil, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-tamil",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tamil Nadu Government Digital Portal 2.0 | தமிழ்நாடு அரசு",
  description: "Official Digital Gateway of Government of Tamil Nadu - Services, Information, and Contact Directory",
};

export const viewport: Viewport = {
  themeColor: "#1f4fd8",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`h-full overflow-x-hidden ${hanken.variable} ${tamil.variable} ${mono.variable}`}
    >
      <body className="min-h-full max-w-full overflow-x-hidden flex flex-col bg-paper text-ink antialiased font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand focus:text-white focus:rounded-md focus:outline-none"
        >
          Skip to main content / முதன்மைப் பகுதிக்குச் செல்க
        </a>
        <div className="flex-1 max-w-full overflow-x-hidden flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
