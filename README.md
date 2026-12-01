# Morse Provider for GitHub Copilot Chat

Use Morse's catalog of uncensored models in VS Code with GitHub Copilot Chat: uncensored builds of DeepSeek, GLM, Kimi, Qwen, Gemma and more, next to the standard open-weight models, all served by the [Morse inference API](https://trymorse.ai/inference). Private, unrestricted, and open-source inference on an OpenAI-compatible API.

---

## ⚡ Quick Start
1. Install the Morse Copilot Chat extension [here](https://marketplace.visualstudio.com/items?itemName=trymorse.morse-vscode-chat).
2. Open VS Code's chat interface.
3. Click the model picker and click "Manage Models...".
4. Select "Morse" provider.
5. Provide your Morse API key. You can create one in the [Morse console](https://console.trymorse.ai).
6. Choose the models you want to add to the model picker. 🥳

The extension lists every chat model from Morse's model list (`https://inference.trymorse.ai/v1/models`), with each model's context window and tool support. To change or clear your key later, run **Manage Morse Provider** from the Command Palette.

## ✨ Why use the Morse provider in Copilot
* Access current open-weight LLMs (DeepSeek, GLM, Kimi, Qwen, MiniMax, Gemma and more) with tool calling in Copilot Chat's agent and ask modes.
* Morse keeps no prompt and no response, and providers see Morse as the customer, not you. Some models can also run in a trusted execution environment (TEE).
* One API key and one bill across every model. Prices per model are on [trymorse.ai/inference/models](https://trymorse.ai/inference/models).

---

## Requirements
* VS Code 1.104.0 or higher.
* A Morse API key from [console.trymorse.ai](https://console.trymorse.ai).

## 🛠️ Development
```bash
git clone https://github.com/trymorse/morse-vscode-chat
cd morse-vscode-chat
npm install
npm run compile
```
Press F5 to launch an Extension Development Host.

Common scripts:
- Build: `npm run compile`
- Watch: `npm run watch`
- Lint: `npm run lint`
- Format: `npm run format`

---

## 📚 Learn more
* [Morse inference API docs](https://trymorse.ai/inference/docs)
* [VS Code Chat Provider API](https://code.visualstudio.com/api/extension-guides/ai/language-model-chat-provider)

---

## Support & License
* Open issues: https://github.com/trymorse/morse-vscode-chat/issues
* License: MIT License Copyright (c) 2026 Watermark Labs, Inc.

Based on the MIT-licensed [Hugging Face Provider for GitHub Copilot Chat](https://github.com/huggingface/huggingface-vscode-chat).
