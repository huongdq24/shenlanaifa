import type {Metadata} from 'next';
import './globals.css';
import { LanguageProvider } from '@/hooks/use-translation';

export const metadata: Metadata = {
  title: 'CÔNG TY TNHH VẬT LIỆU MỚI SHEN LAN AI FA',
  description: 'Công ty TNHH Vật Liệu Mới Shen Lan Ai Fa chuyên nghiên cứu, sản xuất và kinh doanh sơn phủ bảo vệ bo mạch.',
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
      <body className="font-body antialiased overflow-x-hidden" suppressHydrationWarning>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
