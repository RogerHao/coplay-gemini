import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CoPlay - AI Story Companion",
  description: "Interactive AI storytelling companion for children aged 3-8",
  applicationName: "CoPlay",
  authors: [{ name: "CoPlay Team" }],
  keywords: ["children", "stories", "AI", "interactive", "education"],

  // PWA Configuration
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "CoPlay",
  },

  // Open Graph
  openGraph: {
    title: "CoPlay - AI Story Companion",
    description: "Interactive AI storytelling companion for children aged 3-8",
    type: "website",
    siteName: "CoPlay",
  },

  // Prevent indexing during development
  robots: process.env.NODE_ENV === "development" ? "noindex" : "index, follow",

  // Icons (using SVG for better scaling)
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#C62828",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to Google Fonts for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-dvh bg-cream text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
