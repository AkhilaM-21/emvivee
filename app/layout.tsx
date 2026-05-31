import type { Metadata } from "next";
import { Syne, DM_Sans, Cairo, JetBrains_Mono } from 'next/font/google';
import "./globals.css";

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-arabic',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "EMVIVE — Cloud ERP for Saudi Arabia & UAE",
    template: "%s — EMVIVE",
  },
  description:
    "One platform for ERP, HR, workflows, reporting and app building. Arabic-ready, ZATCA-compliant cloud software built for Middle East businesses.",
  metadataBase: new URL("https://emvive.com"),
  openGraph: {
    siteName: "EMVIVE",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "EMVIVE — Cloud ERP for Saudi Arabia & UAE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@emvive",
    creator: "@emvive",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="alternate" hrefLang="en" href="https://emvive.com/en" />
        <link rel="alternate" hrefLang="ar" href="https://emvive.com/ar" />
        <link rel="alternate" hrefLang="x-default" href="https://emvive.com/en" />
      </head>
      <body className={`${syne.variable} ${dmSans.variable} ${cairo.variable} ${jetbrainsMono.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
