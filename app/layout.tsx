import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Waste Management - Prenájom kontajnerov a likvidácia odpadu',
  description: 'Profesionálne služby v oblasti nakladania s odpadmi, prenájom kontajnerov všetkých veľkostí.',
  keywords: 'kontajner, odvoz odpadu, likvidácia odpadu, prenájom kontajnerov, stavebný odpad',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sk">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
