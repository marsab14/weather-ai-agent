import { SYSTEM_PROMPT } from "../providers.js";
import { ANTHROPIC_TOOLS, runTool } from "../tools.js";

export async function runAnthropicAgent(userMessage, config) {
  const client = config.createClient();
  const messages = [{ role: "user", content: userMessage }];

  while (true) {
    const response = await client.messages.create({
      model: config.model,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      tools: ANTHROPIC_TOOLS,
      messages,
    });

    messages.push({ role: "assistant", content: response.content });

    if (response.stop_reason !== "tool_use") {
      return response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("");
    }

    const toolResults = [];
    for (const block of response.content) {
      if (block.type === "tool_use") {
        console.log(`[agent] calling tool: ${block.name}`, block.input);
        toolResults.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: runTool(block.name, block.input),
        });
      }
    }

    messages.push({ role: "user", content: toolResults });
  }
}
