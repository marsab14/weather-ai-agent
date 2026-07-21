import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const PROVIDERS = ["anthropic", "openai", "gemini", "deepseek", "kimi"];

export const SYSTEM_PROMPT =
  "You are a helpful assistant. Use tools when needed.";

export function getProviderConfig(name) {
  switch (name) {
    case "anthropic":
      return {
        name,
        model: "claude-sonnet-4-6",
        kind: "anthropic",
        createClient: () => new Anthropic(),
      };
    case "openai":
      return {
        name,
        model: "gpt-4o-mini",
        kind: "openai",
        createClient: () => new OpenAI({ apiKey: process.env.OPENAI_API_KEY }),
      };
    case "deepseek":
      return {
        name,
        model: "deepseek-chat",
        kind: "openai",
        createClient: () =>
          new OpenAI({
            apiKey: process.env.DEEPSEEK_API_KEY,
            baseURL: "https://api.deepseek.com",
          }),
      };
    case "kimi":
      return {
        name,
        model: "moonshot-v1-8k",
        kind: "openai",
        createClient: () =>
          new OpenAI({
            apiKey: process.env.MOONSHOT_API_KEY,
            baseURL: "https://api.moonshot.ai/v1",
          }),
      };
    case "gemini":
      return {
        name,
        model: "gemini-2.0-flash",
        kind: "gemini",
        createClient: () => new GoogleGenerativeAI(process.env.GEMINI_API_KEY),
      };
    default:
      throw new Error(`Unhandled provider: ${name}`);
  }
}
