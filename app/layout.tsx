import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mitech - Technology IT Solutions Next.js App',
  description: 'Mitech - Technology IT Solutions Next.js Template',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        {/* Local Assets CSS */}
        <link rel="stylesheet" href="/assets/css/vendor/vendor.min.css" />
        <link rel="stylesheet" href="/assets/css/plugins/plugins.min.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
