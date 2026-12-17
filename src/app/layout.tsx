import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteProvider } from "@/components/SiteProvider";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
});

const caveat = localFont({
  src: "./fonts/caveat-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-handwriting",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sibhi | Systems & Security",
  description:
    "I build systems, I break systems, I build systems that build systems, and I build systems that break systems.",
  metadataBase: new URL("https://xibhi.pages.dev"),
  alternates: {
    canonical: "https://xibhi.pages.dev",
  },
  authors: [{ name: "Sibhi Balamurugan", url: "https://github.com/xibhi" }],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/avatar.webp", type: "image/webp" }],
    apple: "/avatar.webp",
  },
  openGraph: {
    title: "Sibhi | Systems & Security",
    description:
      "I build systems, I break systems, I build systems that build systems, and I build systems that break systems.",
    url: "https://xibhi.pages.dev",
    siteName: "Sibhi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sibhi | Systems & Security",
    description:
      "I build systems, I break systems, I build systems that build systems, and I build systems that break systems.",
    creator: "@xibhi_",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-layout="classic"
      className={`dark ${inter.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-svh antialiased selection:bg-[#4c7795]/20">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
