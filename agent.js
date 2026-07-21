import { runAnthropicAgent } from "./adapters/anthropic.js";
import { runOpenAICompatibleAgent } from "./adapters/openai.js";
import { runGeminiAgent } from "./adapters/gemini.js";

export async function runAgent(userMessage, config) {
  if (config.kind === "anthropic") {
    return runAnthropicAgent(userMessage, config);
  }
  if (config.kind === "openai") {
    return runOpenAICompatibleAgent(userMessage, config);
  }
  if (config.kind === "gemini") {
    return runGeminiAgent(userMessage, config);
  }
  throw new Error(`Unknown provider kind: ${config.kind}`);
}
