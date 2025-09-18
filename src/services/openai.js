import OpenAI from "openai";
import config from "../config/index.js";
import { getGreeting } from "../utils/greeting.js";

export class OpenAIService {
  constructor() {
    this.client = new OpenAI({
      apiKey: config.openai.apiKey
    });
  }

  async generateGreeting() {
    const greeting = getGreeting();

    const instructions = `
      Eres un copywriter en español (México). Escribes un solo saludo breve y amigable para un grupo de personas.
      Objetivo: solo un saludo apropiado para la hora del día dirigido a un grupo.
      Estilo y estructura:
      - Una sola oración de máx. 15-20 palabras.
      - Tono: amigable, casual, natural, sin ser muy emotivo ni sentimental.
      - Dirigido a un grupo (usar plural: "todos", "chicos", "familia", etc.).
      - Emojis: exactamente 2; integrados dentro de la oración, pegados a palabras clave, no al inicio ni al final, no juntos.
      - Evita explicaciones, meta-referencias, listas, disculpas.
      Salida: solo la oración final, sin comillas ni encabezados.
    `;

    const prompt = `
      HORA DEL DÍA: Es ${greeting.toLowerCase()} (considera esto para el saludo apropiado)
      Redacta UNA sola oración que:
      1) Sea SOLO un saludo apropiado para la hora del día dirigido a un GRUPO.
      2) Tono amigable y casual (sin ser sentimental).
      3) Use plural para dirigirse al grupo (todos, chicos, familia, etc.).
      4) Integre EXACTAMENTE 2 emojis dentro de la oración (no al principio/fin, no juntos).
      5) Máx. 15-20 palabras, sin explicaciones adicionales.

      Responde solo con la oración final.
    `;

    try {
      const response = await this.client.responses.create({
        model: config.openai.model,
        instructions,
        input: prompt
      });

      return response.output_text.trim();
    } catch (error) {
      console.error("Error generating greeting with OpenAI:", error);
      throw error;
    }
  }
}

export default OpenAIService;