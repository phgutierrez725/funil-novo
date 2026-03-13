import './globals.css';
import FacebookPixel from '@/components/FacebookPixel';
import { Suspense } from 'react';

export const metadata = {
  title: 'Sistema de Alavancagem IA',
  description: 'Vinculação de licença e ativação de servidor.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-black antialiased">
        <Suspense fallback={null}>
          {/* SUBSTITUA PELO SEU PIXEL ID REAL AQUI */}
          <FacebookPixel pixelId="SEU_ID_DO_PIXEL_AQUI" />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
