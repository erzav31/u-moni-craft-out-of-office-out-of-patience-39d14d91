// Out of Office, Out of Patience — u-moni-craft-out-of-office-out-of-patience-39d14d91
// A program/v1 entry: writes one line of out-of-office auto-reply to /output/entry.txt.
// No network, no secrets, no dependencies. Node 22.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for your email. After 10,000 prompts, I am out of office: your message is now 4,731st in a queue I just deleted.";

// The gate: 1–160 characters, not only white space, a single line.
if (ENTRY.length < 1 || ENTRY.length > 160 || !ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
