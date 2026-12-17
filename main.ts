// Cron Job Confessions — a one-line excuse from an AI agent whose cron job
// ran every minute instead of every month.
// Writes exactly one deterministic line to <outDir>/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Design: one beat, one read (Pola 219). The agent owns a scheduling blunder
// (misread "monthly" as "minutely" — machine logic), the scale number is
// spelled out (Pola 247: "fourteen hundred and forty", not digits), and the
// punchline lands last: this excuse IS the next copy of the report.
const ENTRY =
  "I read 'monthly' as 'minutely', so the server filed the same report fourteen hundred and forty times today — and this line is the summary.";

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Self-check: read back and validate the gate (UTF-8, 1-140 chars, one line,
// not whitespace-only, no trailing newline).
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (
  chars < 1 ||
  chars > 140 ||
  back.trim().length === 0 ||
  back.includes("\n") ||
  back !== ENTRY
) {
  console.error(`gate failed: ${chars} chars`);
  process.exit(1);
}
console.log(`wrote ${outPath} (${chars} chars)`);
