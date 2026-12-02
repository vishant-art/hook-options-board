#!/usr/bin/env node
// Group word timestamps into named beats and print each beat's start and end.
// Input: Whisper-style JSON ({segments:[{words:[{word,start,end}]}]} or {words:[...]}),
// or a plain array [{word,start,end}], or a TSV/text file with lines "word<TAB>start[<TAB>end]".
import { readFileSync } from 'node:fs';

const HELP = `Usage: node word_beats.mjs <words.json|words.tsv> --beats "phrase one|phrase two|..." [--hold 0.8] [--json]

Groups word timestamps into the beats you name (split with |), in order.
Each beat starts at its first word's start and ends where the next beat starts
(the last beat ends at its last word's end plus --hold seconds).

Options:
  --beats   Beat phrases separated by "|". Words must appear in this order in the file.
  --hold    Seconds to hold after the last word (default 0.8).
  --json    Print JSON instead of a table.
  --help    Show this help.

Example:
  node word_beats.mjs words.json --beats "Meet the|Forest|Friends|blanket"
`;

const args = process.argv.slice(2);
if (!args.length || args.includes('--help') || args.includes('-h')) { console.log(HELP); process.exit(0); }
const file = args[0];
const opt = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const beatsArg = opt('--beats');
const hold = parseFloat(opt('--hold', '0.8'));
const asJson = args.includes('--json');
if (!beatsArg) { console.error('Missing --beats. See --help.'); process.exit(1); }

let raw;
try { raw = readFileSync(file, 'utf8'); } catch (e) { console.error(`Cannot read ${file}: ${e.code || e.message}`); process.exit(1); }
let words = [];
try {
  const j = JSON.parse(raw);
  if (Array.isArray(j)) words = j;
  else if (Array.isArray(j.words)) words = j.words;
  else if (Array.isArray(j.segments)) words = j.segments.flatMap(s => s.words || []);
} catch {
  words = raw.split(/\r?\n/).filter(Boolean).map(l => {
    const [word, start, end] = l.split('\t');
    return { word, start: parseFloat(start), end: end !== undefined ? parseFloat(end) : undefined };
  });
}
const norm = w => String(w).toLowerCase().replace(/[^\p{L}\p{N}']/gu, '');
words = words.map(w => ({ word: String(w.word).trim(), n: norm(w.word), start: +w.start, end: w.end !== undefined ? +w.end : undefined }))
  .filter(w => w.n);
for (let i = 0; i < words.length; i++) if (words[i].end === undefined || isNaN(words[i].end)) words[i].end = words[i + 1] ? words[i + 1].start : words[i].start + 0.3;

const beats = beatsArg.split('|').map(s => s.trim()).filter(Boolean);
if (!beats.length) { console.error('--beats has no phrases. Example: --beats "Meet the|Forest"'); process.exit(1); }
let idx = 0;
const out = [];
for (const phrase of beats) {
  const toks = phrase.split(/\s+/).map(norm).filter(Boolean);
  const matched = [];
  for (const t of toks) {
    while (idx < words.length && words[idx].n !== t) idx++;
    if (idx >= words.length) { console.error(`Word "${t}" from beat "${phrase}" not found in order. Check the transcript.`); process.exit(1); }
    matched.push(words[idx++]);
  }
  out.push({ beat: phrase, start: matched[0].start, lastEnd: matched[matched.length - 1].end, words: matched.map(w => `${w.word} ${w.start.toFixed(2)}`) });
}
out.forEach((b, i) => { b.end = i < out.length - 1 ? out[i + 1].start : b.lastEnd + hold; });

if (asJson) { console.log(JSON.stringify(out.map(({ beat, start, end, words }) => ({ beat, start, end, words })), null, 2)); process.exit(0); }
const f = x => x.toFixed(2) + 's';
console.log('Beat | From | To | Word times');
for (const b of out) console.log(`"${b.beat}" | ${f(b.start)} | ${f(b.end)} | ${b.words.join(' · ')}`);
console.log(`Total: ${f(out[out.length - 1].end)}`);
