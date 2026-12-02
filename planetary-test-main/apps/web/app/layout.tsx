import { Suspense } from 'react';
import type { Metadata } from 'next';
import StoreProvider from '@/components/StoreProvider';
import './global.css';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Solar System | Planetary Positions',
  description: 'Interactive Solar System with real-time planetary positions',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className="bg-slate-950 text-white antialiased">
        <Suspense fallback={null}>
          <StoreProvider>
            <Header />
            <main className="flex flex-1 flex-col items-center justify-center px-4 py-4">
              {children}
            </main>
            <Footer />
          </StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}