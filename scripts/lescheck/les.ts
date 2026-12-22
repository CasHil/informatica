import fs from 'node:fs';
import path from 'node:path';

// What the lesson check reads: one lesson as a single prompt, plus the facts that an
// earlier check already confirmed with a source.

const TEXT = new Set(['.md', '.vue', '.py', '.sql', '.ts', '.js', '.csv', '.html', '.css', '.ttl', '.rq', '.txt', '.xml', '.json']);
const MAX_FILE = 40_000;

export interface Les {
  code: string;
  map: string;
  bestanden: Map<string, string>;
}

export function lesMappen(root: string): Map<string, string> {
  const mappen = new Map<string, string>();
  for (const plan of fs.globSync('lessen/*/*/*/lesplan.md', { cwd: root })) {
    const map = path.dirname(plan);
    const code = path.basename(map).split('-')[0];
    if (code) mappen.set(code, map);
  }
  return mappen;
}

const KERN = 'SDCBEFP';

function plek(code: string): number {
  const kern = KERN.indexOf(code.charAt(0));
  return kern < 0 ? KERN.length : kern;
}

/** The core every student takes comes first, so that is what gets checked if the money runs out. */
export function volgorde(a: string, b: string): number {
  return plek(a) - plek(b) || a.localeCompare(b, 'nl', { numeric: true });
}

export function leesLes(root: string, code: string, map: string): Les {
  const bestanden = new Map<string, string>();
  const basis = path.join(root, map);
  for (const naam of fs.readdirSync(basis, { recursive: true, encoding: 'utf8' }).toSorted()) {
    const vol = path.join(basis, naam);
    if (TEXT.has(path.extname(naam)) && !naam.startsWith('.') && fs.statSync(vol).isFile()) {
      bestanden.set(naam, fs.readFileSync(vol, 'utf8'));
    }
  }
  return { code, map, bestanden };
}

function bijgeknipt(tekst: string): string {
  if (tekst.length <= MAX_FILE) return tekst;
  return `${tekst.slice(0, MAX_FILE)}\n[cut here: the file has ${tekst.length} characters; report nothing about the missing part]`;
}

export function alsPrompt(les: Les): string {
  return [...les.bestanden].map(([naam, tekst]) => `<file name="${naam}">\n${bijgeknipt(tekst)}\n</file>`).join('\n\n');
}

export function bevestigd(root: string, code: string): string[] {
  return fs.globSync('feitencheck/rapport-*.jsonl', { cwd: root }).flatMap((rapport) =>
    fs.readFileSync(path.join(root, rapport), 'utf8').split('\n').filter(Boolean)
      .map((regel): { code?: string; claim?: string; verdict?: string; correct?: string } => JSON.parse(regel))
      .filter((feit) => feit.code === code && feit.verdict !== 'onbekend')
      .map((feit) => (feit.correct ? `${feit.claim} -> corrected to: ${feit.correct}` : String(feit.claim))));
}

const plat = (tekst: string): string => tekst.replaceAll(/\s+/g, ' ').trim();

/** The quote must really be in the file, so a finding can be placed and an invented one is dropped. */
export function citaatKlopt(les: Les, bestand: string, citaat: string): boolean {
  const tekst = les.bestanden.get(bestand);
  return tekst !== undefined && plat(citaat).length > 0 && plat(tekst).includes(plat(citaat));
}
