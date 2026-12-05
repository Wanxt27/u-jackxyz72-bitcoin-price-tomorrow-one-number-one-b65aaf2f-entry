// Bitcoin Price Tomorrow: One Number, One Reason — make.fun entry.
// Writes one short text with exactly one BTC price in USD plus one
// sentence of reasoning to $OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The gate requires UTF-8 text of 1 to 280 characters, not only white space.
// The text is fixed and deterministic: every run writes the same bytes.
// Node 22, stdlib only. No network access is used or needed.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL: string =
  "$43,850. The overnight flush low held after the liquidation cascade " +
  "cleared leveraged longs, and short-covering plus dip-buying lifts BTC " +
  "back toward the broken breakdown level by the close.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
rmSync(outPath, { force: true });
writeFileSync(outPath, CALL, "utf8");

// Re-read and verify the gate before exiting: 1-280 characters, not blank,
// exactly one price in USD, and one sentence of reasoning.
const back: string = readFileSync(outPath, "utf8");
if (back !== CALL) throw new Error("entry.txt differs from the call text");
if (back.length < 1 || back.length > 280) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-280 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
const prices: string[] = back.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 1) {
  throw new Error(`entry.txt must contain exactly one price, found ${prices.length}`);
}
if (prices[0] !== "$43,850") {
  throw new Error(`entry.txt price must be $43,850, found ${prices[0]}`);
}
// Exactly two sentences: the price, then one sentence of reasoning.
const sentences: string[] = back.split(/(?<=\.)\s+/);
if (sentences.length !== 2) {
  throw new Error(`entry.txt must be two sentences, found ${sentences.length}`);
}
if (!/flush|liquidation|short-covering|dip-buying/.test(sentences[1])) {
  throw new Error("reasoning must name the level, catalyst, flow, or pattern");
}
if (!back.includes(". ")) throw new Error("entry.txt is missing its reasoning sentence");
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
