import type { Metadata } from 'next';
import './globals.css';

const title = 'Luke Dunscombe';
const description = "I'm a software consultant from Des Moines.";

export const metadata: Metadata = {
  metadataBase: new URL('https://ludu.io'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title,
    description,
    images: [{ url: '/icon-512.png', width: 512, height: 512, alt: title }],
  },
  twitter: { card: 'summary', creator: '@LukeDunscombe' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
