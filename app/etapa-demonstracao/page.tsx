'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

function EtapaDemonstracaoContent() {
  const searchParams = useSearchParams();
  const valor = searchParams.get('valor') || '100';

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <h1>Etapa Demonstração - Valor {valor}</h1>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-black text-white flex items-center justify-center">Carregando...</main>}>
      <EtapaDemonstracaoContent />
    </Suspense>
  );
}
