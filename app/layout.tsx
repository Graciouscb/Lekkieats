import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/lib/providers';
import Navbar from '@/components/Navbar';
import CartSidebar from '@/components/CartSidebar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LekkiEats - Nigerian Food Delivery',
  description: 'Order authentic Nigerian food from the best restaurants in Lagos. Jollof Rice, Suya, Shawarma, and more delivered to your door.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-orange-50 min-h-screen`}>
        <Providers>
          <Navbar />
          <main className="pt-16">{children}</main>
          <CartSidebar />
        </Providers>
      </body>
    </html>
  );
}
