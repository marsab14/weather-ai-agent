/**
 * Multi-provider weather AI agent (tool-calling loop).
 *
 * Install:  npm install
 *
 * Env keys (see .env.example):
 *   ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY,
 *   DEEPSEEK_API_KEY, MOONSHOT_API_KEY
 *
 * Select provider (CLI overrides AI_PROVIDER; default anthropic):
 *   node index.js
 *   node index.js --provider openai
 *   AI_PROVIDER=gemini node index.js
 *   node index.js --provider deepseek
 *   node index.js --provider kimi
 */

import { parseProvider } from "./cli.js";
import { getProviderConfig } from "./providers.js";
import { runAgent } from "./agent.js";

const providerName = parseProvider();
const config = getProviderConfig(providerName);
console.log(`[agent] provider=${config.name} model=${config.model}`);

const answer = await runAgent(
  "What's the weather like in Pune right now?",
  config,
);
console.log("\nFinal answer:", answer);
