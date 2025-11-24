"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, Target, Clock, AlertCircle, TrendingUp } from "lucide-react";
import { QuizAnswers } from "@/lib/quiz-data";

export default function QuizResultPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<QuizAnswers | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("quizAnswers");
    if (saved) {
      setAnswers(JSON.parse(saved));
    } else {
      router.push("/quiz");
    }
  }, [router]);

  if (!answers) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#00C974] border-t-transparent" />
      </div>
    );
  }

  const objetivo = answers[1] as string;
  const refeicoes = answers[6] as string;
  const horarioDificil = answers[10] as string;
  const dificuldades = Array.isArray(answers[9]) ? answers[9] : [answers[9]];
  const prazo = answers[15] as string;

  return (
    <div className="min-h-screen bg-white px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-[#00C974] rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Seu plano inicial está pronto!
        </h1>
        <p className="text-gray-600">
          Com base nas suas respostas, montamos recomendações ideais para você.
        </p>
      </div>

      {/* Cards de recomendações */}
      <div className="space-y-4 mb-8">
        {/* Objetivo */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#00C974] rounded-full flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Seu objetivo</h3>
              <p className="text-gray-700">{objetivo}</p>
            </div>
          </div>
        </div>

        {/* Refeições */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#00C974] rounded-full flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Refeições recomendadas
              </h3>
              <p className="text-gray-700">{refeicoes} refeições por dia</p>
            </div>
          </div>
        </div>

        {/* Horário difícil */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#00C974] rounded-full flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Horário de atenção
              </h3>
              <p className="text-gray-700">
                {horarioDificil} - vamos focar nesse período
              </p>
            </div>
          </div>
        </div>

        {/* Dificuldades */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#00C974] rounded-full flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Vamos trabalhar em
              </h3>
              <ul className="text-gray-700 space-y-1">
                {dificuldades.map((dif, idx) => (
                  <li key={idx}>• {dif}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Prazo */}
        <div className="bg-[#00C974] bg-opacity-10 rounded-2xl p-5 border-2 border-[#00C974]">
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 mb-1">
              Meta de resultados
            </h3>
            <p className="text-[#00C974] font-bold text-lg">{prazo}</p>
          </div>
        </div>
      </div>

      {/* Botão */}
      <button
        onClick={() => router.push("/auth/cadastro")}
        className="w-full bg-[#00C974] text-white py-4 px-6 rounded-2xl font-semibold text-lg shadow-lg hover:bg-[#00b368] transition-all duration-300 hover:scale-105"
      >
        Criar minha conta para continuar
      </button>
    </div>
  );
}
