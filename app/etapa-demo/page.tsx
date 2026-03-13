import ProgressBar from "@/components/ProgressBar";
import Link from 'next/link';

export default function EtapaDemoPage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center">
      <div className="w-full bg-red-600 text-center text-[10px] md:text-xs font-black py-2 uppercase italic tracking-widest">
        ⚠️ demonstração real da tecnologia em ação
      </div>

      
<ProgressBar step={3} />
<section className="max-w-md w-full px-6 py-10 text-center flex flex-col items-center">
        <p className="text-zinc-500 font-bold text-xs tracking-[0.25em] uppercase">
          PASSO 3 DE 7
        </p>

        <h1 className="text-3xl md:text-5xl font-black uppercase italic leading-tight mt-2">
          VEJA O <span className="text-green-500">ROBÔ</span> EM AÇÃO
        </h1>

        <p className="text-zinc-400 text-sm mt-4">
          Essa é uma operação real executada pela IA.
          Veja como a tecnologia identifica e executa a entrada.
        </p>

        <div className="mt-6 w-full rounded-2xl border border-zinc-800 bg-zinc-900 overflow-hidden shadow-2xl">
          <div className="aspect-video w-full flex items-center justify-center text-zinc-500 text-sm">
            [ VÍDEO DEMONSTRAÇÃO DO ROBÔ ]
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 w-full">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 py-4 px-2">
            <div className="text-[10px] uppercase text-zinc-500">análise</div>
            <div className="text-green-500 font-bold text-sm mt-1">ia detecta</div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 py-4 px-2">
            <div className="text-[10px] uppercase text-zinc-500">execução</div>
            <div className="text-green-500 font-bold text-sm mt-1">entrada real</div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900 py-4 px-2">
            <div className="text-[10px] uppercase text-zinc-500">resultado</div>
            <div className="text-green-500 font-bold text-sm mt-1">lucro alvo</div>
          </div>
        </div>

        <Link
          href="/etapa-3"
          className="w-full mt-8 bg-green-500 hover:bg-green-400 text-black font-black py-5 rounded-2xl text-xl uppercase italic shadow-[0_0_30px_rgba(34,197,94,0.3)] transition-all"
        >
          VER QUEM JÁ LUCROU 💸
        </Link>
      </section>
    </main>
  );
}
