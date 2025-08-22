// This is a Vercel Serverless Function running in a Node.js environment.
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function POST(req: Request) {
  try {
    const { base64Image, user } = await req.json();

    if (!base64Image || !user) {
      return new Response(JSON.stringify({ error: "Image data or user data is missing." }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const imagePart = {
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64Image,
      },
    };

    const textPart = {
      text: `
        Analise esta imagem de uma refeição. Identifique os alimentos presentes, estime as calorias totais e a distribuição de macronutrientes (proteínas, carboidratos, gorduras).
        Com base no objetivo do usuário de "${user.goal}", forneça uma breve recomendação se esta refeição é adequada.
        Formate a resposta estritamente como o objeto JSON definido no schema.
      `,
    };

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        foodName: { type: Type.STRING, description: 'Nome ou descrição da refeição identificada.' },
        totalCalories: { type: Type.NUMBER, description: 'Estimativa de calorias totais.' },
        macros: {
          type: Type.OBJECT,
          properties: {
            protein: { type: Type.NUMBER, description: 'Estimativa de gramas de proteína.' },
            carbs: { type: Type.NUMBER, description: 'Estimativa de gramas de carboidratos.' },
            fat: { type: Type.NUMBER, description: 'Estimativa de gramas de gordura.' },
          },
        },
        recommendation: { type: Type.STRING, description: 'Recomendação sobre se a refeição se alinha com o objetivo do usuário.' },
      },
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const analysisResult = JSON.parse(jsonText);
    
    return new Response(JSON.stringify(analysisResult), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error("Error in /api/analyzeImage:", error);
    return new Response(JSON.stringify({ error: "Failed to analyze image.", details: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
