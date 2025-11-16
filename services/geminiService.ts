import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateCleaningTasks(roomName: string): Promise<string[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Skapa en städchecklista för ett ${roomName} i ett svenskt hem. Använd korta, tydliga uppgifter i kommandoform. Exempel: "Rengör ugnen", "Torka av lister", "Dammsug golvet". Inkludera 10-15 relevanta uppgifter för rummet.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tasks: {
              type: Type.ARRAY,
              description: "En lista med korta städuppgifter för rummet.",
              items: {
                type: Type.STRING,
                description: "En enskild städuppgift i kommandoform.",
              },
            },
          },
          required: ["tasks"],
        },
      },
    });

    const jsonString = response.text.trim();
    const parsed = JSON.parse(jsonString);

    if (parsed && Array.isArray(parsed.tasks)) {
      return parsed.tasks;
    } else {
      console.error("Unexpected JSON structure:", parsed);
      return ["Kunde inte tolka uppgifterna från AI."];
    }
  } catch (error) {
    console.error("Error generating cleaning tasks:", error);
    throw new Error("Failed to communicate with the AI service.");
  }
}
