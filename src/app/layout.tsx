import type { Metadata } from 'next';
import '@/styles/globals.css';
import Header from '@/components/navigation/Header';
import Footer from '@/components/footer/Footer';

export const metadata: Metadata = {
  title: 'Hummingbird | Unified Risk & Compliance Operations',
  description:
    'Orchestrate the work of AI agents and analysts in a shared workspace built for compliance. Automate routine triage, investigate cases at 10x speed, and file regulatory SARs seamlessly.',
  openGraph: {
    title: 'Hummingbird | Unified Risk & Compliance Operations',
    description:
      'Orchestrate the work of AI agents and analysts in a shared workspace built for compliance.',
    url: 'https://www.hummingbird.co',
    siteName: 'Hummingbird',
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/assets/svg/group-3465839.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-cream antialiased selection:bg-mint selection:text-forest">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
