import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Next.js + W3Relay contact form starter',
  description: 'A Next.js App Router site with a working contact form. No API route, no database.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="wrap nav">
          <a href="/" className="brand">Acme Labs</a>
          <nav><a href="/#features">Features</a><a href="/#contact">Contact</a></nav>
        </header>
        <main>{children}</main>
        <footer className="wrap foot">
          <p>Forms by <a href="https://w3relay.com">W3Relay</a>. Built with Next.js.</p>
        </footer>
      </body>
    </html>
  );
}
