import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const siteUrl = process.env.SITE_URL ?? 'http://localhost:3000';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Making Atlas — Cooking, made understandable.',
  description: 'A welcoming cooking encyclopedia with recipes, techniques, practical advice, troubleshooting, and tools—plus photography, video, and drawing to come.',
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: 'Making Atlas — Cooking, made understandable.',
    description: 'Recipes, techniques, advice, troubleshooting, and tools for more confident cooking.',
    type: 'website',
    images: [{ url: new URL('/og.png', siteUrl).toString(), width: 1731, height: 909, alt: 'Making Atlas — a warm field guide for curious makers' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Making Atlas — Cooking, made understandable.',
    description: 'Recipes, techniques, advice, troubleshooting, and tools for more confident cooking.',
    images: [new URL('/og.png', siteUrl).toString()],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
