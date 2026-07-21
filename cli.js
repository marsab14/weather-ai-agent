import { PROVIDERS } from "./providers.js";

/** Resolve provider: --provider > AI_PROVIDER > anthropic */
export function parseProvider() {
  const args = process.argv.slice(2);
  const flagIndex = args.indexOf("--provider");
  let fromCli = null;

  if (flagIndex !== -1) {
    fromCli = args[flagIndex + 1];
    if (!fromCli || fromCli.startsWith("--")) {
      console.error("Usage: node index.js [--provider <name>]");
      console.error(`Providers: ${PROVIDERS.join(", ")}`);
      process.exit(1);
    }
  }

  const name = (fromCli || process.env.AI_PROVIDER || "anthropic").toLowerCase();
  if (!PROVIDERS.includes(name)) {
    console.error(`Unknown provider: ${name}`);
    console.error(`Providers: ${PROVIDERS.join(", ")}`);
    process.exit(1);
  }

  return name;
}
