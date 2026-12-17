import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://janakaeranda.konx.cc";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Janaka Eranda | Full Stack Developer & AI Engineer",
    template: "%s | Janaka Eranda",
  },
  description:
    "Portfolio of Janaka Eranda, a Full Stack Developer & AI Engineer from Sri Lanka building modern web apps, AI-powered solutions, and IoT systems.",
  keywords: [
    "Janaka Eranda",
    "Software Engineer",
    "Full Stack Developer",
    "AI Engineer",
    "Next.js Developer",
    "React Developer",
    "IoT Developer",
    "University of Kelaniya",
    "Software Engineer Intern Sri Lanka",
    "Portfolio",
  ],
  authors: [{ name: "Janaka Eranda", url: SITE_URL }],
  creator: "Janaka Eranda",
  publisher: "Janaka Eranda",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Janaka Eranda Portfolio",
    title: "Janaka Eranda | Full Stack Developer & AI Engineer",
    description:
      "Portfolio of Janaka Eranda, a Full Stack Developer & AI Engineer from Sri Lanka building modern web apps, AI-powered solutions, and IoT systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Janaka Eranda | Full Stack Developer & AI Engineer",
    description:
      "Portfolio of Janaka Eranda, a Full Stack Developer & AI Engineer from Sri Lanka building modern web apps, AI-powered solutions, and IoT systems.",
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
