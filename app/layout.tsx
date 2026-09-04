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
  title: 'Cooking Atlas — Making Atlas',
  description: 'A searchable cooking reference with techniques, ingredients, recipes, troubleshooting, learning paths, kitchen tools, and Ask Atlas.',
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: 'Cooking Atlas — Making Atlas',
    description: 'Search cooking techniques, ingredients, recipes, troubleshooting, learning paths, and Ask Atlas for a direct answer.',
    type: 'website',
    images: [{ url: new URL('/og.png', siteUrl).toString(), width: 1731, height: 909, alt: 'Making Atlas — a warm field guide for curious makers' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cooking Atlas — Making Atlas',
    description: 'Search cooking techniques, ingredients, recipes, troubleshooting, learning paths, and Ask Atlas for a direct answer.',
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
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <meta name="theme-color" content="#f4f1eb" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
