import { User, FitnessPlan } from '../types';

// This function now calls our own secure API route on Vercel, not Google directly.
export const generateFitnessPlan = async (user: User, quizData: any): Promise<FitnessPlan> => {
  try {
    const response = await fetch('/api/generatePlan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user, quizData }),
    });

    if (!response.ok) {
      console.error('Server responded with an error:', await response.text());
      throw new Error('A resposta do servidor não foi OK');
    }

    const generatedPlan = await response.json();
    return generatedPlan;

  } catch (error) {
    console.error("Erro ao chamar a API interna para gerar plano:", error);
    // Fallback to a default plan if our API call fails
    return getFallbackPlan();
  }
};

// This function now calls our own secure API route for image analysis.
export const analyzeFoodImage = async (base64Image: string, user: User) => {
  try {
    const response = await fetch('/api/analyzeImage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ base64Image, user }),
    });

    if (!response.ok) {
        console.error('Server responded with an error:', await response.text());
        throw new Error('A resposta do servidor para análise de imagem não foi OK');
    }

    const analysisResult = await response.json();
    return analysisResult;

  } catch (error) {
    console.error("Erro ao chamar a API interna para analisar imagem:", error);
    throw new Error("Não foi possível analisar a imagem. Tente novamente.");
  }
};


// A fallback plan in case of API errors to prevent the app from crashing.
const getFallbackPlan = (): FitnessPlan => ({
    dietPlan: {
        weeklyDiet: Array(7).fill({
            day: "Dia de Exemplo (Falha na API)",
            meals: [
                { name: "Refeição de Fallback", calories: 500, macros: { protein: 30, carbs: 50, fat: 20 }, ingredients: ["Contactar suporte"] },
            ],
            totalCalories: 2000
        }).map((d, i) => ({ ...d, day: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'][i] }))
    },
    workoutPlan: {
        weeklyWorkout: [
            { day: "Segunda-feira", focus: "Fallback", exercises: [{ name: "Verificar Conexão", sets: 3, reps: "10" }] },
            { day: "Quarta-feira", focus: "Fallback", exercises: [{ name: "Tentar Novamente", sets: 3, reps: "10" }] },
            { day: "Sexta-feira", focus: "Fallback", exercises: [{ name: "Contactar Suporte", sets: 3, reps: "10" }] },
        ]
    }
});
