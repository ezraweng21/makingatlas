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
  title: 'Making Atlas — Learn the craft. Make it your own.',
  description: 'A warm, practical field guide to cooking, photography, video, and drawing.',
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: 'Making Atlas — Learn the craft. Make it your own.',
    description: 'A warm, practical field guide to cooking, photography, video, and drawing.',
    type: 'website',
    images: [{ url: new URL('/og.png', siteUrl).toString(), width: 1731, height: 909, alt: 'Making Atlas — a warm field guide for curious makers' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Making Atlas — Learn the craft. Make it your own.',
    description: 'A warm, practical field guide to cooking, photography, video, and drawing.',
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
