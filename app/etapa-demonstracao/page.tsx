'use client';
import { useSearchParams } from 'next/navigation';

export default function EtapaDemonstracao() {
  const searchParams = useSearchParams();
  const valorDeposito = searchParams.get('valor') || '100';
  
  // Lógica para calcular o lucro proporcional (10x o valor como nas etapas anteriores)
  const valorAlavancagem = parseInt(valorDeposito) * 10;

  return (
    <main className="min-h-screen bg-[#070707] text-white flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="w-full max-w-md flex flex-col items-center">
        
        {/* Ícone de Sucesso Animado */}
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-8 animate-pulse shadow-[0_0_30px_rgba(34,197,94,0.2)]">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-black uppercase italic leading-tight text-green-400">
          VAGA RESERVADA!
        </h2>
        
        <p className="text-zinc-400 text-sm mt-4 mb-8 font-medium px-4 leading-relaxed">
          O servidor vinculou sua conta. Finalize o depósito para iniciarmos a alavancagem na sua banca agora.
        </p>

        {/* Card de Valor de Depósito vs Alvo de Alavancagem */}
        <div className="bg-zinc-900 border border-zinc-800 p-0 rounded-3xl w-full mb-8 shadow-2xl overflow-hidden">
          {/* Header do Card */}
          <div className="bg-zinc-800/50 p-4 border-b border-zinc-800 flex justify-between items-center px-6">
            <span className="text-[10px] font-black uppercase tracking-tighter text-zinc-400">Status do Servidor</span>
            <span className="text-[9px] bg-green-500 text-black px-2 py-0.5 rounded-full font-black animate-pulse">PRONTO PARA OPERAR</span>
          </div>

          <div className="p-8 space-y-6">
            <div>
              <p className="text-zinc-500 text-[10px] uppercase font-bold mb-1 tracking-widest">Seu Depósito</p>
              <p className="text-4xl font-black text-white italic">R$ {valorDeposito},00</p>
            </div>

            {/* Divisor Visual */}
            <div className="flex items-center justify-center gap-4">
              <div className="h-[1px] bg-zinc-800 w-full"></div>
              <div className="text-green-500 text-xs">▼</div>
              <div className="h-[1px] bg-zinc-800 w-full"></div>
            </div>

            <div>
              <p className="text-green-500 text-[10px] uppercase font-black mb-1 tracking-widest">Alvo da Alavancagem</p>
              <p className="text-5xl font-black text-green-400 italic">R$ {valorAlavancagem.toLocaleString('pt-BR')},00</p>
            </div>
          </div>
        </div>

        <button 
          onClick={() => window.location.href = 'SEU_LINK_AQUI'}
          className="w-full bg-green-500 text-black text-xl font-black py-6 rounded-2xl uppercase italic shadow-[0_20px_50px_-15px_rgba(34,197,94,0.4)] active:scale-95 transition-all"
        >
          INICIAR AGORA 💸
        </button>

        <p className="mt-8 text-[9px] text-zinc-600 font-bold uppercase italic tracking-widest leading-relaxed">
          ⚠️ ESTA VAGA EXPIRA EM 10 MINUTOS. <br/> SEU SALDO SERÁ MONITORADO PELA IA.
        </p>
      </div>
    </main>
  );
}
