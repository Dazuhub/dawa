import type { Metadata } from 'next';
import './globals.css';
import BottomNav from './components/BottomNav';

export const metadata: Metadata = {
  title: 'Dawa | Your Trusted Online Pharmacy',
  description: 'Order medicines, wellness, and personal care products online. Fast delivery.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="pb-16 md:pb-0">
        {children}
        <BottomNav />
      </body>
    </html>
  );
}
