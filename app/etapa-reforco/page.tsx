'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProgressBar from '@/components/ProgressBar';

function EtapaReforcoContent() {
  const searchParams = useSearchParams();
  const valor = searchParams.get('valor') || '100';

  const metas: Record<string, string> = {
    '20': '200',
    '50': '500',
    '100': '1.000',
    '200': '2.000',
    '500': '5.000',
  };

  const alvo = metas[valor] || '1.000';

  return (
    <main className="min-h-screen bg-[#070707] text-white px-6 py-8 flex flex-col items-center">
      <ProgressBar step={7} />

      <section className="w-full max-w-md text-center mt-6">
        <p className="text-zinc-500 font-bold text-xs tracking-[0.25em] uppercase mb-3">
          PASSO 7 DE 7
        </p>

        <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-[10px] font-black uppercase tracking-widest text-green-400 mb-6">
          Escolha registrada com sucesso
        </div>

        <h1 className="text-4xl md:text-5xl font-black uppercase italic leading-tight">
          FALTA SÓ <span className="text-green-400">INICIAR</span><br />
          SUA BANCA
        </h1>

        <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-left">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase font-black text-zinc-500 mb-1">
                Seu depósito
              </p>
              <p className="text-4xl font-black italic text-white">
                R$ {valor}
              </p>
            </div>

            <div className="text-right">
              <p className="text-[10px] uppercase font-black text-green-400 mb-1">
                Alvo da IA
              </p>
              <p className="text-4xl font-black italic text-green-400">
                R$ {alvo}
              </p>
            </div>
          </div>
        </div>

        <p className="text-zinc-400 text-sm mt-6 leading-relaxed">
          Após o depósito, a IA identifica sua conta e inicia a alavancagem automaticamente.
        </p>

        <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-2xl aspect-video flex items-center justify-center text-zinc-500 text-sm font-bold px-4">
          [ VÍDEO CURTO DE REFORÇO / ALAVANCAGEM REAL ]
        </div>

        <div className="mt-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-left">
          <p className="text-green-400 text-sm font-black uppercase mb-3">
            O que acontece depois:
          </p>

          <ul className="space-y-2 text-sm text-zinc-300">
            <li>✔ banca identificada</li>
            <li>✔ IA analisa o melhor momento</li>
            <li>✔ operação executada automaticamente</li>
            <li>✔ alvo da sua banca é buscado</li>
          </ul>
        </div>

        <Link
          href={`/etapa-6?valor=${valor}`}
          className="block w-full mt-6 bg-green-500 hover:bg-green-400 text-black text-xl font-black rounded-2xl py-5 transition-all text-center uppercase italic shadow-[0_0_25px_rgba(34,197,94,0.35)]"
        >
          INICIAR MINHA BANCA AGORA 🍀
        </Link>
      </section>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#070707] text-white flex items-center justify-center">
          <div className="text-zinc-400 text-sm uppercase tracking-[0.25em]">
            Carregando...
          </div>
        </main>
      }
    >
      <EtapaReforcoContent />
    </Suspense>
  );
}
