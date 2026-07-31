import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'SRD Innovations | Next-Gen Enterprise Software & AI Engineering',
  description: 'SRD Innovations builds cutting-edge enterprise software solutions, web & mobile applications, AI/ML integrations, and scalable cloud architectures.',
  keywords: ['SRD Innovations', 'Software Engineering', 'AI Solutions', 'Web Development', 'Mobile Apps', 'Cloud Architecture'],
  authors: [{ name: 'SRD Innovations Team' }],
  themeColor: '#07090e',
  icons: {
    icon: '/images/logo.jpg',
    shortcut: '/images/logo.jpg',
    apple: '/images/logo.jpg',
  },
  openGraph: {
    title: 'SRD Innovations | Enterprise Software & AI Engineering',
    description: 'Delivering high-performance software engineering, AI integration, and modern web applications.',
    images: ['/images/logo.jpg'],
    url: 'https://srd-innovations.github.io/Website/',
    siteName: 'SRD Innovations',
    type: 'website',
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
        <link rel="icon" href="/images/logo.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/images/logo.jpg" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
