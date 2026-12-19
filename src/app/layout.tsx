import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'Avert Docs | Your guide to Avert',
  description: 'Find coins before they find you. Documentation for Avert — the social intelligence-driven crypto discovery platform.',
  metadataBase: new URL('https://docs.avert.click'),
  openGraph: {
    title: 'Avert Docs',
    description: 'Find coins before they find you.',
    url: 'https://docs.avert.click',
    siteName: 'Avert Docs',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avert Docs',
    description: 'Find coins before they find you.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700&display=swap" rel="stylesheet" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('avert-docs-theme') || 'dark';
                document.documentElement.setAttribute('data-theme', theme);
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
