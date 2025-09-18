import dotenv from "dotenv";

dotenv.config();

export const config = {
  // WhatsApp Configuration
  whatsapp: {
    groupName: process.env.GROUP_NAME,
    webVersionCache: {
      type: 'remote',
      remotePath: 'https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html'
    }
  },

  // OpenAI Configuration
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || "gpt-4o"
  },

  // Message Configuration
  message: {
    maxWords: 20,
    emojiCount: 2
  },

  // Time Configuration
  time: {
    timezone: process.env.TIMEZONE || "America/Mexico_City",
    locale: "es-MX"
  },
};

// Validación de configuración requerida
export function validateConfig() {
  const required = [
    'OPENAI_API_KEY',
    'GROUP_NAME'
  ];

  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

export default config;