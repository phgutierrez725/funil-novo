import ProgressBar from "@/components/ProgressBar";
import Link from "next/link";

export default function Etapa3() {
  return (
    <main className="min-h-screen bg-[#070707] text-white flex flex-col items-center font-sans">
      <div className="w-full bg-red-600 text-center py-2 px-4">
        <p className="text-[10px] font-black uppercase italic">⚠️ 12 VAGAS RESTANTES PARA HOJE</p>
      </div>

      
<ProgressBar step={4} />
<section className="w-full max-w-[450px] px-5 py-8 text-center flex flex-col items-center">
        <h2 className="text-2xl font-black uppercase italic mb-8">
          VEJA QUEM JÁ <span className="text-green-400">LUCROU</span>
        </h2>

        {/* Grade 2x2 */}
        <div className="grid grid-cols-2 gap-3 w-full mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="relative aspect-[9/16] bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-black border-b-[8px] border-b-transparent ml-1"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/etapa-4"
          className="w-full bg-green-500 text-black text-xl font-black py-5 rounded-xl uppercase italic shadow-[0_10px_40px_-10px_rgba(34,197,94,0.5)] active:scale-95"
        >
          QUERO LUCRAR AGORA 💸
        </Link>
      </section>
    </main>
  );
}
