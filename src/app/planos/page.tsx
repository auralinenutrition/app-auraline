"use client";

import { useRouter } from "next/navigation";
import { Check, Crown, Sparkles } from "lucide-react";

export default function PlanosPage() {
  const router = useRouter();

  const handleSelectPlan = (plan: string) => {
    localStorage.setItem("selectedPlan", plan);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Escolha seu plano
        </h1>
        <p className="text-gray-600">
          Selecione o plano ideal para sua jornada
        </p>
      </div>

      {/* Planos */}
      <div className="max-w-4xl mx-auto space-y-6">
        {/* GRATUITO */}
        <div className="bg-white border-2 border-[#00C974] rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-gray-900">Gratuito</h3>
            <span className="text-3xl font-bold text-[#00C974]">R$ 0</span>
          </div>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-[#00C974] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Registrar até 2 refeições</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-[#00C974] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">1 rotina básica</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-[#00C974] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Gráfico simples</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-[#00C974] flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">1 lembrete diário</span>
            </li>
          </ul>
          <button
            onClick={() => handleSelectPlan("free")}
            className="w-full bg-white text-[#00C974] py-3 px-6 rounded-xl font-semibold border-2 border-[#00C974] hover:bg-gray-50 transition-all"
          >
            Continuar grátis
          </button>
        </div>

        {/* PREMIUM */}
        <div className="bg-gradient-to-br from-[#00C974] to-[#00b368] rounded-2xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-white text-[#00C974] px-3 py-1 rounded-full text-xs font-bold">
            MAIS USADO
          </div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-white" />
            <h3 className="text-2xl font-bold text-white">Premium</h3>
          </div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-4xl font-bold text-white">R$ 14,90</span>
            <span className="text-white text-opacity-80">/mês</span>
          </div>
          <p className="text-white text-opacity-90 mb-4">ou R$ 99/ano</p>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Refeições ilimitadas</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Todas as rotinas completas</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Fotos ilimitadas</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Gráficos avançados</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Lembretes ilimitados</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Resumo semanal</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Badges e motivação inteligente</span>
            </li>
          </ul>
          <button
            onClick={() => handleSelectPlan("premium")}
            className="w-full bg-white text-[#00C974] py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-lg"
          >
            Assinar Premium
          </button>
        </div>

        {/* VITALÍCIO */}
        <div className="bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-4">Vitalício</h3>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-4xl font-bold text-white">R$ 99</span>
            <span className="text-white text-opacity-90">pagamento único</span>
          </div>
          <ul className="space-y-3 mb-6">
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white font-semibold">Tudo do Premium</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Acesso vitalício</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Temas exclusivos</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Diário pessoal</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Rotinas avançadas</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Receitas exclusivas</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Badge VIP</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
              <span className="text-white">Acesso antecipado a novas funções</span>
            </li>
          </ul>
          <button
            onClick={() => handleSelectPlan("lifetime")}
            className="w-full bg-white text-amber-600 py-3 px-6 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-lg"
          >
            Acessar Vitalício
          </button>
        </div>
      </div>
    </div>
  );
}
