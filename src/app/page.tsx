"use client";

import { useRouter } from "next/navigation";
import { Leaf } from "lucide-react";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-white">
      {/* Logo */}
      <div className="flex flex-col items-center mb-12">
        <div className="w-20 h-20 rounded-full bg-[#00C974] flex items-center justify-center mb-4 shadow-lg">
          <Leaf className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 text-center">
          Auraline Nutrition
        </h1>
        <p className="text-gray-600 mt-2 text-center max-w-sm">
          Seu plano de nutrição personalizado
        </p>
      </div>

      {/* Botões */}
      <div className="w-full max-w-md space-y-4">
        <button
          onClick={() => router.push("/quiz")}
          className="w-full bg-[#00C974] text-white py-4 px-6 rounded-2xl font-semibold text-lg shadow-lg hover:bg-[#00b368] transition-all duration-300 hover:scale-105"
        >
          Vamos começar
        </button>

        <button
          onClick={() => router.push("/auth/login")}
          className="w-full bg-white text-[#00C974] py-4 px-6 rounded-2xl font-semibold text-lg border-2 border-[#00C974] hover:bg-gray-50 transition-all duration-300"
        >
          Já possuo cadastro
        </button>
      </div>

      {/* Footer */}
      <p className="text-gray-400 text-sm mt-12">
        Sua jornada saudável começa aqui
      </p>
    </div>
  );
}
