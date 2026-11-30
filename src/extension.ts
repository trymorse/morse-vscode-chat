import * as vscode from "vscode";
import { MorseChatModelProvider } from "./provider";

export function activate(context: vscode.ExtensionContext) {
	// Build a descriptive User-Agent to help quantify API usage
	const ext = vscode.extensions.getExtension("trymorse.morse-vscode-chat");
	const extVersion = ext?.packageJSON?.version ?? "unknown";
	const vscodeVersion = vscode.version;
	// Keep UA minimal: only extension version and VS Code version
	const ua = `morse-vscode-chat/${extVersion} VSCode/${vscodeVersion}`;

	const provider = new MorseChatModelProvider(context.secrets, ua);
	// Register the Morse provider under the vendor id used in package.json
	vscode.lm.registerLanguageModelChatProvider("morse", provider);

	// Management command: configure the API key.
	context.subscriptions.push(
		vscode.commands.registerCommand("morse.manage", async () => {
			await setToken(context);
		})
	);
}

async function setToken(context: vscode.ExtensionContext): Promise<void> {
	const existing = await context.secrets.get("morse.apiKey");
	const apiKey = await vscode.window.showInputBox({
		title: "Morse API Key",
		prompt: existing ? "Update your Morse API key (leave empty to clear)" : "Enter your Morse API key",
		ignoreFocusOut: true,
		password: true,
		value: existing ?? "",
	});
	if (apiKey === undefined) {
		return; // user canceled
	}
	if (!apiKey.trim()) {
		await context.secrets.delete("morse.apiKey");
		vscode.window.showInformationMessage("Morse API key cleared.");
		return;
	}
	await context.secrets.store("morse.apiKey", apiKey.trim());
	vscode.window.showInformationMessage("Morse API key saved.");
}

export function deactivate() {}
