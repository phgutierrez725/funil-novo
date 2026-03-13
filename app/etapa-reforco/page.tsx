'use client';
import ProgressBar from "@/components/ProgressBar";
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function EtapaReforcoPage() {
  const searchParams = useSearchParams();
  const valor = searchParams.get('valor') || '100';

  const metas: Record<string, string> = {
    '20': '200',
    '50': '500',
    '100': '1000',
    '200': '2000',
    '500': '5000',
  };

  const alvo = metas[valor] || '1000';

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <ProgressBar step={7} />
      <div className="max-w-md mx-auto space-y-8 pt-10 text-center flex flex-col items-center">
        <p className="text-zinc-500 font-bold text-xs tracking-[0.25em] uppercase">
          PASSO 7 DE 7
        </p>

        <div className="bg-green-500/10 border border-green-500/30 px-4 py-2 rounded-full text-[10px] font-black text-green-500 uppercase tracking-widest">
          escolha registrada com sucesso
        </div>

        <h1 className="text-3xl md:text-5xl font-black uppercase italic leading-tight">
          FALTA SÓ <span className="text-green-500">INICIAR</span> SUA BANCA
        </h1>

        <div className="w-full bg-zinc-900 border border-zinc-800 p-6 rounded-3xl text-left shadow-xl">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-zinc-500 text-[10px] font-bold uppercase">Seu Depósito</p>
              <p className="text-3xl font-black italic">R$ {valor}</p>
            </div>

            <div className="text-right">
              <p className="text-green-500 text-[10px] font-bold uppercase italic">Alvo da IA</p>
              <p className="text-3xl font-black italic text-green-500">R$ {alvo}</p>
            </div>
          </div>
        </div>

        <p className="text-zinc-300 text-sm max-w-sm">
          Após o depósito, a IA identifica sua conta e inicia a alavancagem automaticamente.
        </p>

        <div className="w-full rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden">
          <div className="aspect-video w-full flex items-center justify-center text-zinc-500 text-sm">
            [ VÍDEO CURTO DE REFORÇO / ALAVANCAGEM REAL ]
          </div>
        </div>

        <div className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-left">
          <p className="text-green-500 text-sm font-black uppercase italic">
            o que acontece depois:
          </p>

          <ul className="mt-3 space-y-2 text-sm text-zinc-300">
            <li>✔ banca identificada</li>
            <li>✔ IA analisa o melhor momento</li>
            <li>✔ operação executada automaticamente</li>
            <li>✔ alvo da sua banca é buscado</li>
          </ul>
        </div>

        <Link
          href={`/etapa-6?valor=${valor}`}
          className="w-full bg-green-500 text-black font-black py-6 rounded-2xl text-xl uppercase italic shadow-[0_20px_50px_-15px_rgba(34,197,94,0.4)] hover:scale-[1.02] transition-all"
        >
          INICIAR MINHA BANCA AGORA 💸
        </Link>
      </div>
    </main>
  );
}
