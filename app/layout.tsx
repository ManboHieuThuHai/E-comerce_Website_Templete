import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'vietnamese'] });

export const metadata: Metadata = {
  title: 'E-commerce Store - Mua sắm trực tuyến',
  description: 'Website thương mại điện tử hiện đại với Next.js',
  keywords: ['ecommerce', 'shopping', 'online store', 'mua sắm'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
