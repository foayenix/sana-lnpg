import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SANA - Turn Holistic Care Into Evidence-Based Medicine",
  description: "The unified platform connecting 50,000+ CAM practitioners, millions of wellness journeys, and breakthrough research that's changing healthcare. Evidence-based healing platform for complementary medicine.",
  keywords: [
    "CAM practice management",
    "wellness tracking app",
    "holistic health evidence",
    "complementary medicine platform",
    "evidence-based healing",
    "practitioner management software",
    "health tracking",
    "wellness platform",
    "NHS integration",
    "SANA Health",
  ],
  authors: [{ name: "SANA Health Technologies" }],
  creator: "SANA Health Technologies",
  publisher: "SANA Health Technologies",
  metadataBase: new URL("https://sana-health.com"),
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://sana-health.com",
    title: "SANA - Evidence-Based Healing Platform",
    description: "Unifying complementary medicine through evidence, technology, and trust. Connect 50,000+ CAM practitioners with millions of wellness journeys.",
    siteName: "SANA",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SANA - Evidence-Based Healing Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SANA - Turn Holistic Care Into Evidence-Based Medicine",
    description: "The unified platform connecting CAM practitioners, wellness journeys, and breakthrough research.",
    images: ["/og-image.png"],
    creator: "@SANAHealth",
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0A5C3E" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
