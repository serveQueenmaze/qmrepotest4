import './globals.css';
import { Cinzel_Decorative, Spectral } from 'next/font/google';

const cinzel = Cinzel_Decorative({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-cinzel',
});
const spectral = Spectral({
  weight: ['300','400','500','600','700'],
  subsets: ['latin'],
  variable: '--font-body',
});

export const metadata = {
  title: 'Queen Maze — Where desire meets discipline.',
  description: 'A forward-facing brand exploring refined power dynamics.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${spectral.variable}`}>
      <body className="bg-black text-zinc-100">{children}</body>
    </html>
  );
}