# WhatsApp Bot

A Node.js bot that automatically sends AI-generated greetings to WhatsApp groups using OpenAI and WhatsApp Web.

## Features

- 🤖 AI-powered greeting generation using OpenAI GPT
- 📱 WhatsApp Web integration for group messaging
- ⏰ Time-aware greetings (good morning, afternoon, evening)
- 🌍 Timezone support (default: Mexico City)
- 🔧 Environment-based configuration

## Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key
- WhatsApp account
- Internet connection for WhatsApp Web authentication

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd whatsapp-bot
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure your environment variables:
```env
GROUP_NAME=Your Group Name
OPENAI_API_KEY=your-openai-api-key-here
OPENAI_MODEL=gpt-4o
TIMEZONE=America/Mexico_City
```

## Usage

### Basic Usage

1. Start the bot:
```bash
npm start
```

2. Scan the QR code with your WhatsApp mobile app when prompted

3. The bot will automatically send a greeting to the specified group

### Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `GROUP_NAME` | Name of the WhatsApp group | - | ✅ |
| `OPENAI_API_KEY` | Your OpenAI API key | - | ✅ |
| `OPENAI_MODEL` | OpenAI model to use | `gpt-4o` | ❌ |
| `TIMEZONE` | Timezone for time-aware greetings | `America/Mexico_City` | ❌ |

## Project Structure

```
whatsapp-bot/
├── src/
│   ├── config/
│   │   └── index.js          # Configuration management
│   ├── handlers/
│   │   └── messageHandler.js # Message handling logic
│   ├── services/
│   │   ├── openai.js         # OpenAI integration
│   │   └── whatsapp.js       # WhatsApp Web integration
│   └── utils/
│       └── greeting.js       # Time-based greeting utilities
├── main.js                   # Application entry point
├── package.json
└── README.md
```

## Troubleshooting

### Common Issues

**QR Code doesn't appear**
- Ensure WhatsApp Web is not already logged in on another device
- Check internet connection
- Restart the application

**Group not found**
- Verify the exact group name in `GROUP_NAME` environment variable
- Ensure the WhatsApp account has access to the group

**OpenAI API errors**
- Verify your API key is valid and has sufficient credits
- Check if the specified model is available

**Browser/Puppeteer issues on server**
- Install required browser dependencies
- Ensure sufficient memory allocation
- Consider using `--no-sandbox` flag for Docker environments

### Logs and Debugging

The application provides console logging for:
- WhatsApp client status
- Message sending results
- Error details
- Generated greetings

## Security Considerations

- Never commit `.env` file to version control
- Use environment variables for sensitive data
- Regularly rotate OpenAI API keys
- Monitor API usage and costs

## Acknowledgments

- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) for WhatsApp Web integration
- [OpenAI](https://openai.com/) for AI-powered content generation

---

**⚠️ Disclaimer**: This bot uses WhatsApp Web, which may violate WhatsApp's Terms of Service. Use at your own risk and consider using official WhatsApp Business API for production applications.