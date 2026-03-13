import Link from "next/link";
import ProgressBar from "@/components/ProgressBar";

export default function Etapa2() {
  return (
    <main className="min-h-screen bg-[#070707] text-white flex flex-col items-center">
      <div className="w-full bg-red-600 text-center text-sm md:text-base font-bold py-3 px-4">
        ⚠️ ATENÇÃO: RESTAM APENAS 12 VAGAS ANTES DO ENCERRAMENTO
      </div>

      <ProgressBar step={2} />

      <section className="max-w-3xl mx-auto px-6 py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-black leading-tight uppercase">
          EU VOU <span className="text-green-400">ALAVANCAR SUA BANCA</span> USANDO MINHA INTELIGÊNCIA ARTIFICIAL
        </h1>

        <p className="text-gray-400 text-lg mt-6">
          Você não precisa aprender nada. Eu coloco minha tecnologia para trabalhar para você agora.
        </p>

        <div className="mt-3 bg-zinc-900 border border-zinc-800 rounded-2xl aspect-video flex items-center justify-center text-gray-500 text-xl font-bold px-4">
          [ VÍDEO: EU TE MOSTRANDO A OPERAÇÃO ]
        </div>

        <div className="mt-5 space-y-2 text-sm md:text-base text-zinc-300">
          <p>✔ IA analisa centenas de sinais por segundo</p>
          <p>✔ executa a entrada automaticamente</p>
          <p>✔ busca multiplicar a banca inicial</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <p className="text-zinc-500 text-[10px] uppercase font-bold mb-1">Tecnologia</p>
            <p className="text-green-400 font-bold">IA Privada</p>
          </div>

          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <p className="text-zinc-500 text-[10px] uppercase font-bold mb-1">Execução</p>
            <p className="text-green-400 font-bold">Eu opero p/ você</p>
          </div>

          <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <p className="text-zinc-500 text-[10px] uppercase font-bold mb-1">Prazo</p>
            <p className="text-green-400 font-bold">Ainda Hoje</p>
          </div>
        </div>

        <Link
          href="/etapa-demo"
          className="block w-full mt-10 bg-green-500 hover:bg-green-400 text-black text-2xl font-black rounded-xl py-6 transition-all text-center uppercase shadow-[0_0_25px_rgba(34,197,94,0.4)]"
        >
          QUERO QUE VOCÊ ALAVANQUE MINHA BANCA
        </Link>
      </section>
    </main>
  );
}
