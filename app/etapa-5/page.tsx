'use client';
import ProgressBar from "@/components/ProgressBar";
import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Etapa5() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const valor = searchParams.get('valor') || '100';
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutos

  // Timer de Reserva no Topo
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleFinalStep = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // DISPARO DO PIXEL AQUI (Comentado para demonstração)
    // if (window.fbq) fbq('track', 'Lead', { value: valor, currency: 'BRL' });

    // Simulação da Página de Ponte (Redireciona para a página de demonstração)
    setTimeout(() => {
      router.push(`/etapa-reforco?valor=`);
    }, 3000); // Página de ponte de 3 segundos
  };

  return (
    <main className="min-h-screen bg-[#070707] text-white flex flex-col items-center p-6 font-sans">
      <ProgressBar step={6} />
      
      {/* Timer de Reserva no Topo */}
      <div className="w-full max-w-md bg-green-500/10 border border-green-500/30 p-2 rounded-full mt-4 mb-10 text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-300">
          Sua vaga está reservada por: <span className="text-green-500 text-sm font-black ml-1">{formatTime(timeLeft)}</span>
        </p>
      </div>

      <div className="w-full max-w-md text-center">
        <p className="text-zinc-500 font-bold text-xs tracking-[0.25em] uppercase mb-3">
          PASSO 6 DE 7
        </p>

        <h2 className="text-3xl font-black uppercase italic leading-tight text-zinc-100">
          ESTAMOS <span className="text-green-400">QUASE LÁ!</span>
        </h2>
        
        <p className="text-zinc-300 text-sm mt-4 font-semibold">
          Estamos vinculando sua conta ao sistema.
        </p>

        <p className="text-zinc-400 text-sm mt-5 leading-relaxed font-medium">
          Deixe seu contato oficial. Após o seu depósito, nossa IA identificará sua conta e nós te chamaremos no WhatsApp para iniciar a alavancagem.
        </p>

        <form onSubmit={handleFinalStep} className="mt-10 space-y-5 text-left">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black text-zinc-500 ml-1">E-mail de Cadastro na Casa</label>
            <input required type="email" placeholder="email@exemplo.com" className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-xl outline-none focus:border-green-500 transition-all text-white placeholder-zinc-700" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black text-zinc-500 ml-1">WhatsApp para te chamarmos</label>
            <input required type="tel" placeholder="(00) 00000-0000" className="w-full bg-zinc-900 border border-zinc-800 p-4 rounded-xl outline-none focus:border-green-500 transition-all text-white placeholder-zinc-700" />
          </div>

          {/* Botão com Estado de Loading (A Animação de Ponte) */}
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-black text-xl font-black py-6 rounded-2xl uppercase italic shadow-[0_20px_50px_-15px_rgba(34,197,94,0.4)] mt-8 active:scale-95 transition-all relative overflow-hidden"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                VINCULANDO IA...
              </span>
            ) : (
              `DEPOSITAR R$ ${valor} AGORA 💸`
            )}
          </button>
        </form>

        <p className="mt-6 text-xs text-zinc-400 font-medium">
          🔒 Seus dados são usados apenas para ativação da IA.
        </p>

        <p className="mt-4 text-[10px] text-zinc-600 font-bold uppercase italic">
          ⚠️ O sistema só libera o sinal após o depósito identificado.
        </p>
      </div>
    </main>
  );
}
