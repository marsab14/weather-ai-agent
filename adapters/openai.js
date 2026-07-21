import { SYSTEM_PROMPT } from "../providers.js";
import { OPENAI_TOOLS, runTool } from "../tools.js";

/** OpenAI-compatible loop (ChatGPT, DeepSeek, Kimi). */
export async function runOpenAICompatibleAgent(userMessage, config) {
  const client = config.createClient();
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: userMessage },
  ];

  while (true) {
    const response = await client.chat.completions.create({
      model: config.model,
      messages,
      tools: OPENAI_TOOLS,
    });

    const message = response.choices[0]?.message;
    if (!message) {
      throw new Error("No message in provider response");
    }

    messages.push(message);

    const toolCalls = message.tool_calls;
    if (!toolCalls || toolCalls.length === 0) {
      return message.content ?? "";
    }

    for (const call of toolCalls) {
      const name = call.function.name;
      const input = JSON.parse(call.function.arguments || "{}");
      console.log(`[agent] calling tool: ${name}`, input);
      const output = runTool(name, input);
      messages.push({
        role: "tool",
        tool_call_id: call.id,
        content: output,
      });
    }
  }
}
