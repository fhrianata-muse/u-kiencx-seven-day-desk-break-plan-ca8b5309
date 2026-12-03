// Seven-Day Desk Reset — entry program (program/v1).
// Writes one seven-day desk-break plan for office workers to
// /output/entry.txt. The plan is kept as a literal and checked
// against the competition gate at run time (UTF-8 text, 1 to 1000
// characters, not only white space) before anything is written.
// Each day is one routine of five minutes or less, no equipment.
// Daily totals stay near 3-4 minutes: holds and repeats are counted
// so a beginner finishes inside the five-minute limit.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PLAN = [
  "Seven-Day Desk Reset: 5 minutes a day, no equipment, at your desk.",
  "Mon 10:00 Neck: chin tucks x10, neck circles 30s a side, shoulder rolls x10, eyes to window 20s, breathe in 4s out 6s x4.",
  "Tue 11:00 Shoulders: blade squeezes x10 (hold 5s), arm circles 20s a side, clasped-hands chest stretch 20s, eyes 20s, breathe x4.",
  "Wed 14:00 Back: seated twist 20s a side, chair cat-cow x8, side bends 20s a side, eyes 20s, breathe x4.",
  "Thu 10:30 Posture: sit tall, chin tucks x10, blades down x10 (hold 5s), stand, calf raises x10, eyes 20s, breathe x4.",
  "Fri 15:00 Eyes & hands: gaze 20 feet away 20s, slow blinks x10, wrist circles 20s a side, finger spreads x10, breathe x4.",
  "Sat 10:00 Full body: neck circles 20s a side, shoulder rolls x10, seated twist 20s a side, calf raises x10, eyes 20s, breathe x4.",
  "Sun 16:00 Reset: pick your stiffest move from the week, repeat it x10, eyes 20s, breathe in 4s out 6s x6. Done in 5 minutes.",
].join("\n");
const LOWER = 1;
const UPPER = 1000;
const OUT = "/output/entry.txt";

function gateFailures(text: string): string[] {
  const failures: string[] = [];
  if (text.length < LOWER || text.length > UPPER) {
    failures.push(`length ${text.length} outside ${LOWER}-${UPPER}`);
  }
  if (!text.trim()) {
    failures.push("must not be only whitespace");
  }
  if (text.trim() !== text) {
    failures.push("must not start or end with whitespace");
  }
  for (const ch of text) {
    if (ch.codePointAt(0)! < 32 && ch !== "\n") {
      failures.push("must not contain control characters");
      break;
    }
  }
  return failures;
}

function main(): number {
  const failures = gateFailures(PLAN);
  if (failures.length > 0) {
    for (const failure of failures) {
      console.error("gate failed: " + failure);
    }
    return 1;
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, PLAN, "utf8");
  return 0;
}

process.exit(main());
