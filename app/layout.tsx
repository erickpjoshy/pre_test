import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import QueryProvider from '@/utils/QueryProvider';
import { Toaster } from 'sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Preamble Education Kerala | UPSC & Kerala PSC Coaching',
  description:
    'Preamble Education in Kerala offers expert coaching for UPSC, Kerala PSC, KAS, Secretariat Assistant, LSGS, Degree Level Exam, and other government service exams. With experienced faculty, updated study materials, online & offline classes, mock tests, and personalized mentoring, we help aspirants achieve success.',
  keywords: [
    'Preamble Education Kerala',
    'UPSC coaching Kerala',
    'Kerala PSC coaching',
    'KAS coaching Kerala',
    'Secretariat Assistant coaching',
    'LSGS coaching',
    'Degree Level Exam Kerala',
    'government exam preparation Kerala',
    'online coaching Kerala',
    'offline coaching Kerala',
  ],
  authors: [{ name: 'Preamble Education' }],
  creator: 'Preamble Education',
  publisher: 'Preamble Education',
  metadataBase: new URL('https://www.mypreamble.com'),
  alternates: {
    canonical: 'https://www.mypreamble.com',
  },
  openGraph: {
    title: 'Preamble Education Kerala | UPSC & Kerala PSC Coaching',
    description:
      'Expert coaching for UPSC, Kerala PSC, KAS, Secretariat Assistant, Degree Level Exam, LSGS, and more. Online & offline courses with top faculty, updated study materials, mock tests, and personalized mentoring.',
    url: 'https://www.mypreamble.com',
    siteName: 'Preamble Education',
    images: [
      {
        url: 'https://www.mypreamble.com/logo.webp',
        alt: 'Preamble Education Kerala - UPSC & PSC Coaching',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Preamble Education Kerala | UPSC & Kerala PSC Coaching',
    description:
      'Preamble Education delivers expert coaching for UPSC, Kerala PSC, KAS, Secretariat Assistant, Degree Level Exam & more with online/offline classes, top faculty, and mock tests.',
    images: ['https://www.mypreamble.com/logo.webp'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <QueryProvider>
          {children}
          <Toaster position="bottom-left" richColors />
        </QueryProvider>
      </body>
    </html>
  );
}
