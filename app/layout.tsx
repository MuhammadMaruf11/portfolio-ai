import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ThemeStyleInjector } from '@/components/layout/ThemeStyleInjector';
import { ThemeProvider, ThemeInitScript } from '@/components/theme/ThemeProvider';
import { getSettings } from '@/lib/cms/store';

export const metadata: Metadata = {
  title: 'Muhammad Maruf — Frontend-focused Full-Stack Developer & CMS',
  description:
    'Portfolio and CMS platform for Muhammad Maruf, Frontend-focused Full-Stack Web & Mobile Application Developer with 3+ years of professional experience with Next.js, React, TypeScript, and Node.js.',
  openGraph: {
    title: 'Muhammad Maruf — Frontend-focused Full-Stack Developer & CMS',
    description:
      'Portfolio & CMS platform of Muhammad Maruf. Exploring scalable web architectures, enterprise ERPs, and high-performance applications.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Maruf — Frontend-focused Full-Stack Developer & CMS',
    description:
      'Portfolio & CMS platform of Muhammad Maruf. Exploring scalable web architectures, enterprise ERPs, and high-performance applications.',
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Muhammad Maruf',
    jobTitle: 'Frontend-focused Full-Stack Web & Mobile Application Developer',
    url: 'https://muhammad-maruf.vercel.app/',
    sameAs: [
      'https://github.com/MuhammadMaruf11',
      'https://www.linkedin.com/in/muhammadmaruf11/',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dhaka',
      addressCountry: 'Bangladesh',
    },
    knowsAbout: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'NestJS',
      'PostgreSQL',
      'MongoDB',
      'React Native',
      'Expo',
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="bg-background text-foreground antialiased selection:bg-accent selection:text-white"
    >
      <head>
        <ThemeInitScript />
        <ThemeStyleInjector settings={settings} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-screen flex flex-col bg-background text-foreground font-sans transition-colors duration-200"
        suppressHydrationWarning
      >
        <ThemeProvider>
          <Navbar initialSettings={settings} />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
