/**
 * OpenAI function-call entry emitted by assistant messages.
 */
export interface OpenAIToolCall {
	id: string;
	type: "function";
	function: { name: string; arguments: string };
}

/**
 * OpenAI function tool definition used to advertise tools.
 */
export interface OpenAIFunctionToolDef {
	type: "function";
	function: { name: string; description?: string; parameters?: object };
}

/**
 * OpenAI-style chat message used for chat completion requests.
 */
export interface OpenAIChatMessage {
	role: OpenAIChatRole;
	content?: string;
	name?: string;
	tool_calls?: OpenAIToolCall[];
	tool_call_id?: string;
}

/**
 * One serving tier of a Morse model (context window, output limit, prices).
 */
export interface MorseModelTier {
	tier?: string;
	context_tokens?: number;
	max_output_tokens?: number;
}

/**
 * A model entry returned by the Morse models endpoint.
 */
export interface MorseModelItem {
	id: string;
	object: string;
	created?: number;
	owned_by?: string;
	type?: string;
	label?: string;
	input_modalities?: string[] | null;
	supported_parameters?: string[];
	tiers?: MorseModelTier[];
}

/**
 * Response envelope for the models listing.
 */
export interface MorseModelsResponse {
	object: string;
	data: MorseModelItem[];
}

/**
 * Buffer used to accumulate streamed tool call parts until arguments are valid JSON.
 */
export interface ToolCallBuffer {
	id?: string;
	name?: string;
	args: string;
}

/** OpenAI-style chat roles. */
export type OpenAIChatRole = "system" | "user" | "assistant" | "tool";
