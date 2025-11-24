"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { quizQuestions, QuizAnswers } from "@/lib/quiz-data";
import { supabase } from "@/lib/supabase";

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [userId, setUserId] = useState("");

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      setUserId(user.id);
    }
  };

  const handleAnswer = (option: string) => {
    if (question.multiple) {
      const current = (answers[question.id] as string[]) || [];
      const newAnswers = current.includes(option)
        ? current.filter((a) => a !== option)
        : [...current, option];
      setAnswers({ ...answers, [question.id]: newAnswers });
    } else {
      setAnswers({ ...answers, [question.id]: option });
    }
  };

  const isSelected = (option: string) => {
    if (question.multiple) {
      return ((answers[question.id] as string[]) || []).includes(option);
    }
    return answers[question.id] === option;
  };

  const canProceed = () => {
    const answer = answers[question.id];
    if (question.multiple) {
      return Array.isArray(answer) && answer.length > 0;
    }
    return !!answer;
  };

  const handleNext = async () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Salvar respostas no Supabase se usuário estiver logado
      if (userId) {
        await supabase.from("quiz_responses").insert({
          user_id: userId,
          respostas: answers,
        });
      }
      
      // Salvar também no localStorage para resultado
      localStorage.setItem("quizAnswers", JSON.stringify(answers));
      router.push("/quiz/result");
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header com progresso */}
      <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 z-10">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <span className="text-sm font-medium text-gray-600">
            {currentQuestion + 1} de {quizQuestions.length}
          </span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-[#00C974] h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 px-6 py-8 flex flex-col">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {question.question}
        </h2>
        {question.multiple && (
          <p className="text-sm text-gray-500 mb-6">
            Selecione uma ou mais opções
          </p>
        )}

        <div className="space-y-3 flex-1">
          {question.options.map((option) => (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              className={`w-full p-4 rounded-xl text-left font-medium transition-all duration-200 ${
                isSelected(option)
                  ? "bg-[#00C974] text-white shadow-lg scale-[1.02]"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {isSelected(option) && (
                  <Check className="w-5 h-5 text-white" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Botão Continuar */}
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`w-full py-4 px-6 rounded-2xl font-semibold text-lg mt-6 flex items-center justify-center gap-2 transition-all duration-300 ${
            canProceed()
              ? "bg-[#00C974] text-white shadow-lg hover:bg-[#00b368] hover:scale-105"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {currentQuestion === quizQuestions.length - 1 ? "Finalizar" : "Continuar"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
