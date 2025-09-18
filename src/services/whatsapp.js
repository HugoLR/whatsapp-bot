import pkg from "whatsapp-web.js";
import qrCode from "qrcode-terminal";
import config from "../config/index.js";

const { Client, LocalAuth } = pkg;

export class WhatsAppService {
  constructor() {
    this.client = new Client({
      authStrategy: new LocalAuth(),
      webVersionCache: config.whatsapp.webVersionCache
    });

    this.setupEventHandlers();
  }

  setupEventHandlers() {
    this.client.on("qr", (qr) => {
      console.log('QR code received');
      qrCode.generate(qr, { small: true });
    });

    this.client.on("auth_failure", (message) => {
      console.error("Authentication failed:", message);
    });

    this.client.on("disconnected", (reason) => {
      console.log("Client disconnected:", reason);
    });
  }

  async initialize() {
    try {
      await this.client.initialize();
      console.log("WhatsApp service initialized");
    } catch (error) {
      console.error("Failed to initialize WhatsApp service:", error);
      throw error;
    }
  }

  async getChats() {
    return await this.client.getChats();
  }

  getClient() {
    return this.client;
  }

  async isReady() {
    return this.client.info !== null;
  }
}

export default WhatsAppService;