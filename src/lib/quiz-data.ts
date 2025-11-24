export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  multiple?: boolean;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual é seu objetivo principal?",
    options: [
      "Emagrecer",
      "Ganhar massa muscular",
      "Manter peso",
      "Melhorar hábitos",
      "Ter mais energia",
    ],
  },
  {
    id: 2,
    question: "Qual seu nível atual?",
    options: ["Iniciante", "Intermediário", "Avançado"],
  },
  {
    id: 3,
    question: "Como você treina?",
    options: [
      "Não treino",
      "1–2x por semana",
      "3–4x por semana",
      "5–6x por semana",
      "Todos os dias",
    ],
  },
  {
    id: 4,
    question: "Quando você treina?",
    options: ["Manhã", "Tarde", "Noite", "Varia muito", "Não treino"],
  },
  {
    id: 5,
    question: "Como você se alimenta atualmente?",
    options: ["Muito mal", "Ruim", "Mediana", "Boa", "Muito boa"],
  },
  {
    id: 6,
    question: "Quantas refeições faz por dia?",
    options: ["2", "3", "4", "5 ou mais"],
  },
  {
    id: 7,
    question: "Como é sua rotina de trabalho/estudo?",
    options: [
      "Sentado o dia todo",
      "Em pé o dia todo",
      "Muito movimento",
      "Trabalha/estuda e não cozinha",
      "Rotina corrida",
      "Bastante tempo livre",
    ],
    multiple: true,
  },
  {
    id: 8,
    question: "Nível de disciplina atual",
    options: ["Muito baixa", "Baixa", "Média", "Alta", "Muito alta"],
  },
  {
    id: 9,
    question: "Dificuldade principal",
    options: [
      "Falta de disciplina",
      "Falta de organização",
      "Não sei o que comer",
      "Esqueço de registrar",
      "Falta de tempo",
    ],
    multiple: true,
  },
  {
    id: 10,
    question: "Qual é o seu horário mais difícil do dia?",
    options: ["Manhã", "Tarde", "Noite", "Madrugada"],
  },
  {
    id: 11,
    question: "Bebe água regularmente?",
    options: [
      "Quase nada",
      "Pouco",
      "Moderado",
      "Muito",
      "Bebo o suficiente",
    ],
  },
  {
    id: 12,
    question: "Como está seu sono?",
    options: ["Muito ruim", "Ruim", "Normal", "Bom", "Excelente"],
  },
  {
    id: 13,
    question: "Já tentou seguir dieta antes?",
    options: ["Sim, muitas vezes", "Algumas vezes", "Poucas vezes", "Nunca"],
  },
  {
    id: 14,
    question: "O que você espera do app?",
    options: [
      "Organização",
      "Motivação",
      "Simplicidade",
      "Acompanhamento",
      "Tudo acima",
    ],
  },
  {
    id: 15,
    question: "Em quanto tempo quer ver resultados?",
    options: ["2 semanas", "1 mês", "2 meses", "3 meses", "Sem prazo definido"],
  },
];

export interface QuizAnswers {
  [key: number]: string | string[];
}
