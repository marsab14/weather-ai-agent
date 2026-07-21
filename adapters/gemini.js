import { SYSTEM_PROMPT } from "../providers.js";
import { GEMINI_TOOLS, runTool } from "../tools.js";

export async function runGeminiAgent(userMessage, config) {
  const genAI = config.createClient();
  const model = genAI.getGenerativeModel({
    model: config.model,
    systemInstruction: SYSTEM_PROMPT,
    tools: GEMINI_TOOLS,
  });

  const chat = model.startChat();
  let result = await chat.sendMessage(userMessage);

  while (true) {
    const response = result.response;
    const functionCalls = response.functionCalls?.() ?? [];

    if (functionCalls.length === 0) {
      return response.text();
    }

    const functionResponses = [];
    for (const call of functionCalls) {
      console.log(`[agent] calling tool: ${call.name}`, call.args);
      const output = runTool(call.name, call.args);
      functionResponses.push({
        functionResponse: {
          name: call.name,
          response: { result: output },
        },
      });
    }

    result = await chat.sendMessage(functionResponses);
  }
}
