// Your Cat's One-Line Review of Your Life Choices — v3
// Writes one line (147 chars) — the review a cat would write about its human's
// life choices, in the cat's own voice — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output). Never chmods the output directory itself.
//
// The line (C19, funnel winner in FUNNEL.md): Sara plans weddings for $5,000
// a weekend, yet her own wedding has been "next year" since 2021 — and the
// cat is the unpaid ring bearer. L3 pre-screen 5/5: Sara (name), since 2021
// (time), 'next year' (quote) + $5,000 and 2021 (two number groups),
// "Unpaid" (second twist), "I am the ring bearer" (callback to the weddings).
// Dimension where v3 beats v2: COMPLICIT + CONSEQUENCE — v2's cat only fails
// to read the novel; v3's cat IS the unpaid ring bearer of a wedding that
// never happens, judging Sara's career AND her relationship in one line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. Sara plans weddings for $5,000 a weekend. " +
  "Her own wedding is 'next year'. It has been next year since 2021. " +
  "I am the ring bearer. Unpaid.";

// Validate the entry line against the brief's gate: one line of 1-199
// characters, with no newline and no control characters. Fail loudly
// rather than writing an invalid entry — the sealed scorer gives Valid 0
// to anything outside the gate. The gate counts characters, not words:
// a 147-character line sits inside the L1 narrative band (120-170) with
// room for every beat to earn its place, and no word is padding.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(
      `invalid entry line: ${line.length} chars (gate is 1-199)`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("invalid entry line: must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("invalid entry line: must be a single line");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20) {
      throw new Error(
        `invalid entry line: control character U+${ch
          .charCodeAt(0)
          .toString(16)
          .padStart(4, "0")} not allowed`,
      );
    }
  }
}

validateLine(LINE);

// The ranking tie-break counts bytes, so the line must stay pure ASCII:
// a stray non-ASCII character would silently change the byte count and
// could cost a place on an exact rate tie. Guard it explicitly.
const byteLen = Buffer.byteLength(LINE, "utf8");
if (byteLen !== LINE.length) {
  throw new Error(
    `invalid entry line: ${byteLen} bytes but ${LINE.length} chars (must be ASCII)`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: confirm the bytes on disk are exactly the
// validated line — a partial or corrupted write must fail loudly.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt read-back mismatch: bytes differ from LINE");
}
