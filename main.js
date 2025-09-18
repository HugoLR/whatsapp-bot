import { validateConfig, config } from "./src/config/index.js";
import WhatsAppService from "./src/services/whatsapp.js";
import OpenAIService from "./src/services/openai.js";
import MessageHandler from "./src/handlers/messageHandler.js";

async function main() {
  try {
    validateConfig();

    const whatsappService = new WhatsAppService();
    const openaiService = new OpenAIService();
    const messageHandler = new MessageHandler(whatsappService, openaiService);

    whatsappService.getClient().once("ready", async () => {
      console.log("WhatsApp Client is ready!");

      await messageHandler.sendGreeting(config.whatsapp.groupName);
    });

    await whatsappService.initialize();

  } catch (error) {
    console.error("Error in main application:", error);
    process.exit(1);
  }
}

main();
