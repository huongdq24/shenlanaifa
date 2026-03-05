import type {Metadata} from 'next';
import './globals.css';
import { LanguageProvider } from '@/hooks/use-translation';

export const metadata: Metadata = {
  title: 'SHENLANAIFA - CÔNG TY TNHH VẬT LIỆU MỚI SHEN LAN AI FA',
  description: 'Chuyên nghiên cứu, sản xuất và kinh doanh sơn phủ bảo vệ bo mạch (Conformal Coating) chất lượng cao. Giải pháp bảo vệ bề mặt sản phẩm điện tử hàng đầu tại Việt Nam.',
  keywords: 'Shenlanaifa, sơn phủ bo mạch, conformal coating, bảo vệ bo mạch, vật liệu mới, slafvn',
  openGraph: {
    title: 'SHENLANAIFA - CÔNG TY TNHH VẬT LIỆU MỚI SHEN LAN AI FA',
    description: 'Chuyên nghiên cứu, sản xuất và kinh doanh sơn phủ bảo vệ bo mạch (Conformal Coating) chất lượng cao.',
    url: 'https://www.slafvn.com/',
    siteName: 'SHENLANAIFA',
    images: [
      {
        url: 'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp',
        width: 800,
        height: 800,
        alt: 'Shenlanaifa Logo',
      },
    ],
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SHENLANAIFA - CÔNG TY TNHH VẬT LIỆU MỚI SHEN LAN AI FA',
    description: 'Chuyên nghiên cứu, sản xuất và kinh doanh sơn phủ bảo vệ bo mạch (Conformal Coating) chất lượng cao.',
    images: ['https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp'],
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
        <link rel="icon" href="https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp" type="image/webp" />
        <link rel="apple-touch-icon" href="https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
