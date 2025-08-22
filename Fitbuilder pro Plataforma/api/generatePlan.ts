// This is a Vercel Serverless Function running in a Node.js environment.
// It is NOT part of the client-side bundle.
import { GoogleGenAI, Type } from "@google/genai";

// The API_KEY is securely accessed from Vercel's environment variables
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function POST(req: Request) {
  try {
    const { quizData } = await req.json();

    if (!quizData) {
      return new Response(JSON.stringify({ error: "Quiz data is missing." }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    
    // The same detailed prompt as before
    const prompt = `
    Gere um plano de dieta semanal e um plano de treino de 3 dias para o seguinte perfil de utilizador, com base nas respostas detalhadas do questionário.
    O plano deve ser altamente específico e adaptado a todos os detalhes fornecidos.
    Formate a resposta estritamente como o objeto JSON definido no schema.

    ## Perfil Completo do Utilizador:

    **Informações Pessoais:**
    - Nome: ${quizData.name}
    - Idade: ${quizData.age} anos
    - Sexo: ${quizData.gender}
    - Altura: ${quizData.height} cm
    - Peso Atual: ${quizData.weight} kg
    - Peso Alvo / Meta Principal: ${quizData.targetWeight} kg
    - Objetivo Principal: "${quizData.goal}"

    **Rotina & Hábitos:**
    - Horas de Sono por noite: ${quizData.sleepHours}
    - Nível de Estresse: ${quizData.stressLevel}
    - Horas que passa sentado por dia: ${quizData.sittingHours}
    - Fuma ou bebe com frequência?: ${quizData.smokingDrinking}

    **Atividade Física:**
    - Frequência de atividade física atual: ${quizData.activityFrequency}
    - Tipo de treino preferido: ${quizData.workoutPreference}
    - Duração disponível por treino: ${quizData.workoutDuration}

    **Alimentação:**
    - Estilo alimentar: ${quizData.dietStyle}
    - Número de refeições por dia: ${quizData.mealsPerDay}
    - Restrições alimentares ou alergias: ${quizData.dietaryRestrictions || 'Nenhuma'}
    - Alimentos que não gosta e prefere evitar: ${quizData.dislikedFoods || 'Nenhum'}

    **Preferências e Saúde:**
    - Preferência de receitas: ${quizData.recipePreference}
    - Hábito de cozinhar: ${quizData.cookingHabit}
    - Problemas de saúde a considerar: ${(quizData.healthIssues && quizData.healthIssues.length > 0) ? quizData.healthIssues.join(', ') : 'Nenhum'}
    - Medicamentos de uso contínuo: ${quizData.medications || 'Nenhum'}

    **Motivação:**
    - Principal motivação para a transformação: ${quizData.motivation}
    - Maior desafio atual para uma rotina saudável: ${quizData.mainChallenge}

    ## Requisitos do Plano (Aderir Estritamente):

    **Plano de Dieta:**
    - 7 dias de dieta.
    - O número de refeições por dia deve corresponder às ${quizData.mealsPerDay} refeições que o utilizador costuma fazer. Nomeie as refeições (ex: Pequeno-almoço, Almoço, Lanche, Jantar).
    - As refeições devem evitar estritamente os alimentos listados em "Alimentos que não gosta".
    - Respeitar todas as restrições alimentares.
    - Para cada refeição: incluir nome, calorias, macros (proteína, carboidratos, gordura) e ingredientes.
    - Calcular o total de calorias diário.

    **Plano de Treino:**
    - 3 dias de treino na semana.
    - Os exercícios devem ser adequados para o objetivo principal ('${quizData.goal}') e a preferência de treino ('${quizData.workoutPreference}').
    - A duração total do treino deve estar alinhada com o tempo disponível ('${quizData.workoutDuration}').
    - Especifique o foco diário (ex: Corpo Inteiro, Pernas e Glúteos), exercícios, séries e repetições.
  `;

  // The same schema as before
  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      dietPlan: {
        type: Type.OBJECT,
        properties: { weeklyDiet: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { day: { type: Type.STRING }, totalCalories: { type: Type.NUMBER }, meals: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, calories: { type: Type.NUMBER }, macros: { type: Type.OBJECT, properties: { protein: { type: Type.NUMBER }, carbs: { type: Type.NUMBER }, fat: { type: Type.NUMBER }, }, }, ingredients: { type: Type.ARRAY, items: { type: Type.STRING } }, }, }, }, }, }, }, }, },
      workoutPlan: {
        type: Type.OBJECT,
        properties: { weeklyWorkout: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { day: { type: Type.STRING }, focus: { type: Type.STRING }, exercises: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, sets: { type: Type.NUMBER }, reps: { type: Type.STRING }, }, }, }, }, }, }, }, },
    },
  };
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const generatedPlan = JSON.parse(jsonText);

    return new Response(JSON.stringify(generatedPlan), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error("Error in /api/generatePlan:", error);
    return new Response(JSON.stringify({ error: "Failed to generate plan.", details: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
