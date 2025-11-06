
import { GoogleGenAI, Type } from "@google/genai";
import { Reminder } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    // In a real app, you'd handle this more gracefully.
    // For this environment, we assume the key is available.
    console.warn("API_KEY environment variable not set for Gemini.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const reminderSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "El título conciso del recordatorio."
        },
        date: {
            type: Type.STRING,
            description: "La fecha para el recordatorio en formato YYYY-MM-DD. La fecha de hoy es " + new Date().toISOString().split('T')[0],
        },
        time: {
            type: Type.STRING,
            description: "La hora para el recordatorio en formato HH:MM (24 horas)."
        },
        location: {
            type: Type.STRING,
            description: "La ubicación física o virtual del evento. Opcional."
        },
        note: {
            type: Type.STRING,
            description: "Cualquier detalle o nota adicional. Opcional."
        },
    },
    required: ["title", "date", "time"]
};

export const createReminderFromText = async (prompt: string): Promise<Partial<Reminder>> => {
    if (!API_KEY) {
        throw new Error("La clave de API de Gemini no está configurada.");
    }
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: `Extrae los detalles para un recordatorio del siguiente texto. Responde únicamente con el JSON. Texto: "${prompt}"`,
            config: {
                systemInstruction: "Eres un asistente experto en crear recordatorios a partir de texto en español. Tu única función es extraer la información solicitada y devolverla en formato JSON estructurado según el esquema proporcionado. No añadas explicaciones ni texto adicional.",
                responseMimeType: "application/json",
                responseSchema: reminderSchema,
                thinkingConfig: { thinkingBudget: 32768 }
            },
        });

        const jsonString = response.text.trim();
        const parsedData = JSON.parse(jsonString);
        
        return parsedData as Partial<Reminder>;

    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("No se pudo generar el recordatorio. Inténtalo de nuevo.");
    }
};
