
import { GoogleGenAI, Type } from "@google/genai";
import { Recommendation } from "../types";

export const analyzeSymptoms = async (selectedSymptoms: string[]): Promise<Recommendation> => {
  // Always use process.env.API_KEY directly for initialization
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze these symptoms and provide potential medical recommendations: ${selectedSymptoms.join(', ')}`,
    config: {
      systemInstruction: "You are a specialized medical analysis AI. Given a list of symptoms, predict the most likely condition and provide holistic health recommendations including diet, lifestyle, precautions, recommended tests, and emergency red flags. IMPORTANT: Be empathetic but professional. Ensure the JSON format is strictly followed.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          condition: { type: Type.STRING, description: "The predicted likely condition name" },
          confidence: { type: Type.NUMBER, description: "Confidence score between 0 and 1" },
          description: { type: Type.STRING, description: "A brief professional description of the condition" },
          dietaryAdvice: { type: Type.ARRAY, items: { type: Type.STRING } },
          lifestyleChanges: { type: Type.ARRAY, items: { type: Type.STRING } },
          precautions: { type: Type.ARRAY, items: { type: Type.STRING } },
          medications: { type: Type.ARRAY, items: { type: Type.STRING } },
          furtherTests: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of clinical tests or screenings to consider" },
          emergencyCare: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Symptoms or scenarios requiring immediate emergency intervention" },
        },
        required: ["condition", "confidence", "description", "dietaryAdvice", "lifestyleChanges", "precautions", "medications", "furtherTests", "emergencyCare"],
      },
    },
  });

  try {
    // Access response.text directly (it is a property)
    const data = JSON.parse(response.text || '{}');
    return data as Recommendation;
  } catch (err) {
    throw new Error("Failed to parse AI response. Please try again.");
  }
};
