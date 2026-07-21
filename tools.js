/** Shared tool schemas + local implementations. */

export const TOOL_NAME = "get_weather";
export const TOOL_DESCRIPTION = "Get the current weather for a given city.";
export const TOOL_PARAMS = {
  type: "object",
  properties: {
    city: { type: "string", description: "City name, e.g. 'Pune'" },
  },
  required: ["city"],
};

export const ANTHROPIC_TOOLS = [
  {
    name: TOOL_NAME,
    description: TOOL_DESCRIPTION,
    input_schema: TOOL_PARAMS,
  },
];

export const OPENAI_TOOLS = [
  {
    type: "function",
    function: {
      name: TOOL_NAME,
      description: TOOL_DESCRIPTION,
      parameters: TOOL_PARAMS,
    },
  },
];

export const GEMINI_TOOLS = [
  {
    functionDeclarations: [
      {
        name: TOOL_NAME,
        description: TOOL_DESCRIPTION,
        parameters: TOOL_PARAMS,
      },
    ],
  },
];

export function getWeather(city) {
  return JSON.stringify({ city, temp_c: 31, condition: "sunny" });
}

export function runTool(name, input) {
  if (name === TOOL_NAME) {
    return getWeather(input.city);
  }
  return `Unknown tool: ${name}`;
}
