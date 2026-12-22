import type { Metadata, Viewport } from "next";
import { Big_Shoulders, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { JsonLd } from "@/components/sites/ayush/json-ld";
import { SITE } from "@/lib/site";
import "./globals.css";

const display = Big_Shoulders({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz"],
});

const body = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s · ${SITE.shortTitle}` },
  description: SITE.description,
  applicationName: SITE.shortTitle,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [...SITE.keywords],
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SITE.shortTitle,
    title: SITE.title,
    description: SITE.description,
    locale: SITE.locale,
    firstName: "Ayush",
    lastName: "Chowdhury",
    username: "itsayushch",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: SITE.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} scroll-smooth antialiased`}>
      <body className="min-h-full bg-ink text-glow">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
