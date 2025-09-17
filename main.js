const { Client, LocalAuth } = require("whatsapp-web.js");
const qrCode = require("qrcode-terminal");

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

  const group = chats.forEach(chat => {
    if (chat.isGroup) {
      console.log(chat.name);
    }
  });

})

client.on("qr", (qr) => {
  console.log('QR recieved', qr);
  qrCode.generate(qr, { small: true });
})

client.initialize();
