import './globals.css';
import ClientLayout from './client-layout.jsx';
import { Plus_Jakarta_Sans, Newsreader } from 'next/font/google';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-newsreader',
  display: 'swap',
});

export const metadata = {
  title: 'Emergencycare360',
  description: 'Saving lives through rapid emergency response.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${newsreader.variable}`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
