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
  title: 'Making Atlas — Self-paced creative courses',
  description: 'A searchable, self-paced learning atlas for cooking, photography, video, and drawing—from first principles to advanced independent practice.',
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: 'Making Atlas — Self-paced creative courses',
    description: 'Detailed lessons, practice prompts, references, and guided courses for cooking, photography, video, and drawing.',
    type: 'website',
    images: [{ url: new URL('/og.png', siteUrl).toString(), width: 1731, height: 909, alt: 'Making Atlas — a warm field guide for curious makers' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Making Atlas — Self-paced creative courses',
    description: 'Detailed lessons, practice prompts, references, and guided courses for cooking, photography, video, and drawing.',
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
        <meta name="theme-color" content="#1d211f" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
