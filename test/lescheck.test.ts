import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { hoogstens, kosten, pasIn } from '../scripts/lescheck/kosten.ts';
import { alsPrompt, bevestigd, citaatKlopt, leesLes, lesMappen, volgorde } from '../scripts/lescheck/les.ts';

const root = path.resolve(import.meta.dirname, '..');
const mappen = lesMappen(root);
const les = leesLes(root, 'B1.3', mappen.get('B1.3') ?? '');

void test('every lesson is found by its code', () => {
  assert.equal(mappen.size, 254);
  assert.match(mappen.get('B1.3') ?? '', /B1\.3-binair-zoeken$/);
});

void test('core lessons come before the electives, in lesson order', () => {
  assert.deepEqual(['Q3.1', 'B1.10', 'S.1', 'B1.9', 'D1.2'].toSorted(volgorde), ['S.1', 'D1.2', 'B1.9', 'B1.10', 'Q3.1']);
});

void test('the prompt holds the lesson files and its components', () => {
  const prompt = alsPrompt(les);
  for (const naam of ['slides.md', 'lesplan.md', 'werkblad.md', 'antwoorden.md', 'components/BinairSpoor.vue']) {
    assert.ok(prompt.includes(`<file name="${naam}">`), naam);
  }
});

void test('a file that is cut says so', () => {
  const lang = { code: 'X', map: '', bestanden: new Map([['a.csv', 'x'.repeat(50_000)]]) };
  assert.match(alsPrompt(lang), /cut here: the file has 50000 characters/);
});

void test('a quote counts only when it is in that file, whatever the line breaks', () => {
  const klein = { code: 'X', map: '', bestanden: new Map([['slides.md', 'Een rij van\n  31 vakjes.']]) };
  assert.ok(citaatKlopt(klein, 'slides.md', 'rij van 31 vakjes'));
  assert.ok(!citaatKlopt(klein, 'slides.md', 'rij van 32 vakjes'));
  assert.ok(!citaatKlopt(klein, 'lesplan.md', 'rij van 31 vakjes'));
  assert.ok(!citaatKlopt(klein, 'slides.md', '  '));
});

void test('facts confirmed earlier are passed along, unknown ones are not', () => {
  assert.ok(bevestigd(root, 'B1.10').some((feit) => feit.includes('13,8 miljard')));
  assert.deepEqual(bevestigd(root, 'Z9.9'), []);
});

void test('cost counts tokens at batch prices and web searches', () => {
  const verbruik = { input_tokens: 1_000_000, output_tokens: 100_000, server_tool_use: { web_search_requests: 3 } };
  assert.equal(kosten('claude-sonnet-5-6', verbruik).toFixed(2), '1.53');
  assert.equal(kosten('claude-opus-5-6', verbruik).toFixed(2), '3.03');
  assert.throws(() => kosten('claude-unknown', verbruik), /No price known/);
});

void test('a lesson starts only when its highest cost fits in the money left', () => {
  const lessen = [{ code: 'A', hoogstens: 1 }, { code: 'B', hoogstens: 1 }, { code: 'C', hoogstens: 1 }];
  assert.deepEqual(pasIn(lessen, 2.5, 10), ['A', 'B']);
  assert.deepEqual(pasIn(lessen, 9, 1), ['A']);
  assert.deepEqual(pasIn(lessen, 0.5, 10), []);
  assert.ok(hoogstens('claude-sonnet-5-6', 60_000) < 1);
});
