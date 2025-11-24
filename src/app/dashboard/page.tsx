"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  TrendingUp,
  Camera,
  Bell,
  Settings,
  Coffee,
  Utensils,
  Moon,
  Apple,
  Droplet,
  CheckCircle,
  LogOut,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("");
  const [userId, setUserId] = useState("");
  const [refeicoes, setRefeicoes] = useState({
    cafe: false,
    almoco: false,
    jantar: false,
    lanche: false,
  });
  const [agua, setAgua] = useState(0);
  const [loading, setLoading] = useState(true);

  const consistencia = 85;
  const refeicoesRegistradas = Object.values(refeicoes).filter(Boolean).length;

  useEffect(() => {
    checkUser();
    loadDailyData();
  }, []);

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push("/auth/login");
      return;
    }

    setUserId(user.id);

    // Buscar nome do usuário
    const { data: userData } = await supabase
      .from("users")
      .select("nome")
      .eq("id", user.id)
      .single();

    if (userData) {
      setUserName(userData.nome);
    }

    setLoading(false);
  };

  const loadDailyData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const hoje = new Date().toISOString().split("T")[0];

    // Carregar refeições do dia
    const { data: meals } = await supabase
      .from("meal_logs")
      .select("*")
      .eq("user_id", user.id)
      .eq("data", hoje);

    if (meals) {
      const refeicoesState: any = {
        cafe: false,
        almoco: false,
        jantar: false,
        lanche: false,
      };

      meals.forEach((meal) => {
        if (meal.tipo in refeicoesState) {
          refeicoesState[meal.tipo] = meal.registrado;
        }
      });

      setRefeicoes(refeicoesState);
    }

    // Carregar água do dia
    const { data: waterData } = await supabase
      .from("water_logs")
      .select("*")
      .eq("user_id", user.id)
      .eq("data", hoje)
      .single();

    if (waterData) {
      setAgua(waterData.copos);
    }
  };

  const toggleRefeicao = async (tipo: string) => {
    const novoEstado = !refeicoes[tipo as keyof typeof refeicoes];
    setRefeicoes({ ...refeicoes, [tipo]: novoEstado });

    const hoje = new Date().toISOString().split("T")[0];

    // Verificar se já existe registro
    const { data: existing } = await supabase
      .from("meal_logs")
      .select("*")
      .eq("user_id", userId)
      .eq("tipo", tipo)
      .eq("data", hoje)
      .single();

    if (existing) {
      // Atualizar
      await supabase
        .from("meal_logs")
        .update({ registrado: novoEstado })
        .eq("id", existing.id);
    } else {
      // Inserir
      await supabase.from("meal_logs").insert({
        user_id: userId,
        tipo,
        registrado: novoEstado,
        data: hoje,
      });
    }
  };

  const updateAgua = async (novoValor: number) => {
    if (novoValor < 0) return;
    setAgua(novoValor);

    const hoje = new Date().toISOString().split("T")[0];

    // Verificar se já existe registro
    const { data: existing } = await supabase
      .from("water_logs")
      .select("*")
      .eq("user_id", userId)
      .eq("data", hoje)
      .single();

    if (existing) {
      // Atualizar
      await supabase
        .from("water_logs")
        .update({ copos: novoValor })
        .eq("id", existing.id);
    } else {
      // Inserir
      await supabase.from("water_logs").insert({
        user_id: userId,
        copos: novoValor,
        data: hoje,
      });
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00C974] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="bg-[#00C974] px-6 py-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Olá, {userName || "Usuário"}! 👋
            </h1>
            <p className="text-white text-opacity-90">Como está seu dia?</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => router.push("/configuracoes")}
              className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
            >
              <Settings className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={handleLogout}
              className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center"
            >
              <LogOut className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Resumo do dia */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <h3 className="font-semibold text-gray-900 mb-4">Resumo do dia</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Consistência</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-[#00C974] h-2 rounded-full"
                    style={{ width: `${consistencia}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-[#00C974]">
                  {consistencia}%
                </span>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Refeições</p>
              <p className="text-2xl font-bold text-gray-900">
                {refeicoesRegistradas}/4
              </p>
            </div>
          </div>
          <button className="w-full bg-[#00C974] text-white py-3 px-4 rounded-xl font-semibold mt-4 flex items-center justify-center gap-2 hover:bg-[#00b368] transition-all">
            <Plus className="w-5 h-5" />
            Registrar refeição
          </button>
        </div>
      </div>

      {/* Rotina de hoje */}
      <div className="px-6 py-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Rotina de hoje</h2>
        <div className="space-y-3">
          {/* Café */}
          <button
            onClick={() => toggleRefeicao("cafe")}
            className={`w-full p-4 rounded-xl flex items-center justify-between transition-all ${
              refeicoes.cafe
                ? "bg-[#00C974] bg-opacity-10 border-2 border-[#00C974]"
                : "bg-gray-50 border border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <Coffee
                className={`w-6 h-6 ${
                  refeicoes.cafe ? "text-[#00C974]" : "text-gray-400"
                }`}
              />
              <span
                className={`font-medium ${
                  refeicoes.cafe ? "text-[#00C974]" : "text-gray-700"
                }`}
              >
                Café da manhã
              </span>
            </div>
            {refeicoes.cafe && (
              <CheckCircle className="w-6 h-6 text-[#00C974]" />
            )}
          </button>

          {/* Almoço */}
          <button
            onClick={() => toggleRefeicao("almoco")}
            className={`w-full p-4 rounded-xl flex items-center justify-between transition-all ${
              refeicoes.almoco
                ? "bg-[#00C974] bg-opacity-10 border-2 border-[#00C974]"
                : "bg-gray-50 border border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <Utensils
                className={`w-6 h-6 ${
                  refeicoes.almoco ? "text-[#00C974]" : "text-gray-400"
                }`}
              />
              <span
                className={`font-medium ${
                  refeicoes.almoco ? "text-[#00C974]" : "text-gray-700"
                }`}
              >
                Almoço
              </span>
            </div>
            {refeicoes.almoco && (
              <CheckCircle className="w-6 h-6 text-[#00C974]" />
            )}
          </button>

          {/* Jantar */}
          <button
            onClick={() => toggleRefeicao("jantar")}
            className={`w-full p-4 rounded-xl flex items-center justify-between transition-all ${
              refeicoes.jantar
                ? "bg-[#00C974] bg-opacity-10 border-2 border-[#00C974]"
                : "bg-gray-50 border border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <Moon
                className={`w-6 h-6 ${
                  refeicoes.jantar ? "text-[#00C974]" : "text-gray-400"
                }`}
              />
              <span
                className={`font-medium ${
                  refeicoes.jantar ? "text-[#00C974]" : "text-gray-700"
                }`}
              >
                Jantar
              </span>
            </div>
            {refeicoes.jantar && (
              <CheckCircle className="w-6 h-6 text-[#00C974]" />
            )}
          </button>

          {/* Lanches */}
          <button
            onClick={() => toggleRefeicao("lanche")}
            className={`w-full p-4 rounded-xl flex items-center justify-between transition-all ${
              refeicoes.lanche
                ? "bg-[#00C974] bg-opacity-10 border-2 border-[#00C974]"
                : "bg-gray-50 border border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3">
              <Apple
                className={`w-6 h-6 ${
                  refeicoes.lanche ? "text-[#00C974]" : "text-gray-400"
                }`}
              />
              <span
                className={`font-medium ${
                  refeicoes.lanche ? "text-[#00C974]" : "text-gray-700"
                }`}
              >
                Lanches
              </span>
            </div>
            {refeicoes.lanche && (
              <CheckCircle className="w-6 h-6 text-[#00C974]" />
            )}
          </button>

          {/* Água */}
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Droplet className="w-6 h-6 text-blue-500" />
                <span className="font-medium text-gray-700">Água</span>
              </div>
              <span className="text-sm font-bold text-blue-500">
                {agua} copos
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateAgua(agua - 1)}
                className="flex-1 bg-white text-blue-500 py-2 rounded-lg font-semibold border border-blue-200 hover:bg-blue-50 transition-all"
              >
                -
              </button>
              <button
                onClick={() => updateAgua(agua + 1)}
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition-all"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Atalhos */}
      <div className="px-6 pb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Atalhos</h2>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => router.push("/progresso")}
            className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-all"
          >
            <TrendingUp className="w-8 h-8 text-[#00C974] mb-2" />
            <p className="font-semibold text-gray-900 text-sm">Progresso</p>
          </button>
          <button
            onClick={() => router.push("/fotos")}
            className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-all"
          >
            <Camera className="w-8 h-8 text-[#00C974] mb-2" />
            <p className="font-semibold text-gray-900 text-sm">Fotos</p>
          </button>
          <button
            onClick={() => router.push("/lembretes")}
            className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-all"
          >
            <Bell className="w-8 h-8 text-[#00C974] mb-2" />
            <p className="font-semibold text-gray-900 text-sm">Lembretes</p>
          </button>
          <button
            onClick={() => router.push("/configuracoes")}
            className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-all"
          >
            <Settings className="w-8 h-8 text-[#00C974] mb-2" />
            <p className="font-semibold text-gray-900 text-sm">Configurações</p>
          </button>
        </div>
      </div>
    </div>
  );
}
