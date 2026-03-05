import type {Metadata} from 'next';
import './globals.css';
import { LanguageProvider } from '@/hooks/use-translation';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.slafvn.com'),
  title: 'Shenlanaifa - Giải pháp vật liệu mới hàng đầu',
  description: 'Công ty TNHH Vật Liệu Mới Shenlanaifa chuyên nghiên cứu, sản xuất và kinh doanh sơn phủ bảo vệ bo mạch.',
  keywords: 'Shenlanaifa, sơn phủ bo mạch, conformal coating, bảo vệ bo mạch, vật liệu mới, slafvn',
  openGraph: {
    title: 'Shenlanaifa - Giải pháp vật liệu mới hàng đầu',
    description: 'Công ty TNHH Vật Liệu Mới Shenlanaifa chuyên nghiên cứu, sản xuất và kinh doanh sơn phủ bảo vệ bo mạch.',
    url: 'https://www.slafvn.com/',
    siteName: 'SHENLANAIFA',
    images: [
      {
        url: 'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp',
        width: 1200,
        height: 630,
        alt: 'Shenlanaifa Logo',
      },
    ],
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shenlanaifa - Giải pháp vật liệu mới hàng đầu',
    description: 'Công ty TNHH Vật Liệu Mới Shenlanaifa chuyên nghiên cứu, sản xuất và kinh doanh sơn phủ bảo vệ bo mạch.',
    images: ['https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp'],
  },
  icons: {
    icon: 'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp',
    apple: 'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <LanguageProvider>
          {children}
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
