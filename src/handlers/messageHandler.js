export class MessageHandler {
  constructor(whatsappService, openaiService) {
    this.whatsappService = whatsappService;
    this.openaiService = openaiService;
  }

  async findGroupByName(groupName) {
    try {
      const chats = await this.whatsappService.getChats();
      return chats.find(chat => chat.isGroup && chat.name === groupName);
    } catch (error) {
      console.error("Error getting chats:", error);
      throw error;
    }
  }

  async sendToGroup(groupName, message) {
    try {
      const group = await this.findGroupByName(groupName);

      if (!group) {
        throw new Error(`Group "${groupName}" not found`);
      }

      await group.sendMessage(message);
      console.log(`Message sent to group: ${groupName}`);
      return true;
    } catch (error) {
      console.error(`Failed to send message to ${groupName}:`, error);
      return false;
    }
  }

  async sendGreeting(groupName) {
    try {
      const greeting = await this.openaiService.generateGreeting();
      console.log(`Generated greeting: ${greeting}`);
      return await this.sendToGroup(groupName, greeting);
    } catch (error) {
      console.error("Failed to send greeting:", error);
      return false;
    }
  }
}

export default MessageHandler;