const { Client, LocalAuth } = require("whatsapp-web.js");
const qrCode = require("qrcode-terminal");
require('dotenv').config();

const GROUP_NAME = process.env.GROUP_NAME;

const client = new Client({
    authStrategy: new LocalAuth(),
    webVersionCache: {
      type: 'remote',
      remotePath: 'https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html',
    },
});

client.once("ready", async () => {
  console.log("Client is ready!");
  const chats = await client.getChats();

  const group = chats.find(chat => chat.isGroup && chat.name === GROUP_NAME);

  if (!group) {
    console.error("Group not found");
    return;
  }

  try {
    await group.sendMessage("Hola familia, buen dia 🌞!");
    console.log("Message sent to the group");
  } catch (error) {
    console.error("Failed to send message:", error);
  }

})

client.on("qr", (qr) => {
  console.log('QR recieved', qr);
  qrCode.generate(qr, { small: true });
})

client.initialize();
