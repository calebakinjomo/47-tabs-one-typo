import * as fs from "fs";

const line =
  "I opened 47 tabs to fix one typo because tab 12 said the typo was intentional, tab 31 said it was a feature, and tab 47 told me to stop asking tabs.";

fs.mkdirSync("/output", { recursive: true });
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}
fs.writeFileSync("/output/entry.txt", line, "utf8");
