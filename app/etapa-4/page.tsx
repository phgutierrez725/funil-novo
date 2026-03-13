'use client';
import ProgressBar from "@/components/ProgressBar";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Etapa4() {
  const router = useRouter();
  const [valorSelecionado, setValorSelecionado] = useState("");
  const [vagas, setVagas] = useState(12);

  // Efeito de escassez: diminuir vagas aleatoriamente
  useEffect(() => {
    const interval = setInterval(() => {
      setVagas((prev) => (prev > 3 ? prev - 1 : prev));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const opcoes = [
    { inicial: "20", potencial: "200", label: "Iniciante" },
    { inicial: "50", potencial: "500", label: "Intermediário" },
    { inicial: "100", potencial: "1.000", label: "MAIS ESCOLHIDA", destaque: true },
    { inicial: "200", potencial: "2.000", label: "Acelerado" },
    { inicial: "500", potencial: "5.000", label: "VIP / ESCALA" },
  ];

  const faqs = [
    { q: "Como vocês vão alavancar minha conta?", a: "Na próxima etapa você deixará seu WhatsApp. Após o depósito, nossa equipe chamará você no privado para vincular seu ID ao nosso servidor de alta performance." },
    { q: "Tenho que pagar alguma taxa antecipada?", a: "Não! Você não paga nada para a gente. O dinheiro do depósito é seu e fica na sua banca para ser multiplicado." },
    { q: "É seguro deixar meu contato?", a: "Sim. Usamos seus dados apenas para entrar em contato e realizar a ativação manual da sua alavancagem." },
    { q: "E se eu nunca tiver operado antes?", a: "Não importa. Você não vai operar. Quem faz 100% do trabalho é a nossa tecnologia, você só acompanha o lucro." },
    { q: "Quanto tempo demora para eu receber o lucro?", a: "O processo de alavancagem dura em média 30 minutos após a confirmação do depósito." },
    { q: "Posso sacar o dinheiro a qualquer momento?", a: "Sim. Assim que a alavancagem finalizar, o saldo fica livre para você sacar via PIX direto para sua conta." },
    { q: "Por que vocês precisam do meu WhatsApp?", a: "Como o processo é exclusivo, precisamos do contato direto para te dar o suporte e confirmar que a IA já pode iniciar na sua conta." },
    { q: "Qual o risco da operação?", a: "Nossa tecnologia opera com margem de segurança agressiva, focada em proteger seu capital inicial enquanto busca o alvo." },
    { q: "Posso fazer mais de uma alavancagem por dia?", a: "Devido à alta demanda, limitamos a 1 operação por CPF a cada 24 horas para garantir a qualidade." },
    { q: "O que acontece se eu não depositar o valor exato?", a: "O sistema pode demorar a identificar. Recomendamos depositar exatamente o valor da banca que você escolher aqui." }
  ];

  return (
    <main className="min-h-screen bg-[#070707] text-white flex flex-col items-center p-6 font-sans">
      <ProgressBar step={5} />
      <div className="w-full max-w-md">
        
        {/* Banner de Escassez */}
        <div className="bg-red-600/10 border border-red-600/20 p-3 rounded-xl mb-6 text-center">
          <p className="text-red-500 text-[10px] font-black uppercase italic animate-pulse">
            ⚠️ Restam apenas {vagas} vagas de alavancagem disponíveis para hoje!
          </p>
        </div>

        <h2 className="text-2xl font-black uppercase italic text-center mb-8">
          1. SELECIONE SUA <span className="text-green-400">BANCA</span>
        </h2>
        
        <div className="space-y-3 mb-10">
          {opcoes.map((item, idx) => (
            <div 
              key={idx}
              onClick={() => setValorSelecionado(item.inicial)}
              className={`flex items-center justify-between p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                valorSelecionado === item.inicial ? 'border-green-500 bg-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'border-zinc-800 bg-zinc-900/50'
              }`}
            >
              <div className="text-left">
                <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${item.destaque ? 'bg-green-500 text-black' : 'bg-zinc-800 text-zinc-400'}`}>
                  {item.label}
                </span>
                <p className="text-xl font-black mt-1 italic">R$ {item.inicial}</p>
              </div>
              <p className="text-green-400 font-black text-lg italic">Alvo R$ {item.potencial}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-800 pt-8">
          <h3 className="text-lg font-black uppercase italic mb-6 text-center text-zinc-400 underline decoration-green-500">Dúvidas Frequentes</h3>
          <div className="space-y-4 mb-10">
            {faqs.map((f, i) => (
              <div key={i} className="bg-zinc-900/40 p-5 rounded-2xl border border-zinc-800/50">
                <p className="text-green-400 font-bold text-sm mb-2 italic">● {f.q}</p>
                <p className="text-zinc-400 text-[11px] leading-relaxed font-medium">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-green-400 font-semibold italic mb-4">
        ⚡ quanto maior a banca, maior o potencial de multiplicação
      </p>

      <button 
          disabled={!valorSelecionado}
          onClick={() => router.push(`/etapa-5?valor=${valorSelecionado}`)}
          className={`w-full py-6 rounded-2xl text-xl font-black uppercase italic transition-all mb-10 ${
            valorSelecionado 
            ? 'bg-green-500 text-black shadow-[0_20px_50px_-15px_rgba(34,197,94,0.4)] active:scale-95' 
            : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
          }`}
        >
          {valorSelecionado ? "PROSSEGUIR PARA IDENTIFICAÇÃO →" : "SELECIONE UM VALOR ACIMA"}
        </button>
      </div>
    </main>
  );
}
