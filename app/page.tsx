'use client';
import ProgressBar from "@/components/ProgressBar";
import VideoInteligente from '@/components/VideoInteligente';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070707] text-white flex flex-col items-center font-sans">
      {/* Barra vermelha de urgência que você pediu */}
      <div className="w-full bg-red-600 text-center text-sm font-black py-3 px-4 uppercase italic">
        ⚠️ Restam apenas 12 vagas antes do encerramento
      </div>

      
<ProgressBar step={1} />
<section className="max-w-3xl mx-auto px-6 py-12 text-center">
        <h1 className="text-4xl md:text-6xl font-black leading-tight uppercase italic">
          COLOQUE <span className="text-green-500">+ DE R$1.000 REAIS</span> NO SEU BOLSO AINDA HOJE
        </h1>

        <p className="text-zinc-400 text-lg mt-6 font-bold uppercase italic">
          EM 2 SIMPLES PASSOS
        </p>

        <p className="text-green-500 font-black mt-8 text-sm tracking-widest italic">
          PASSO 1
        </p>

        <div className="mt-4">
          <VideoInteligente videoId="1040331818" etapa="1" />
        </div>

        <button 
          onClick={() => window.location.href='/etapa-2'}
          className="w-full mt-10 bg-green-500 hover:bg-green-400 text-black text-2xl font-black rounded-2xl py-6 transition-all shadow-[0_20px_50px_-15px_rgba(34,197,94,0.4)] uppercase italic"
        >
          PASSO 2
        </button>
      </section>
    </main>
  );
}
