// Reads lessons for mistakes and unclear explanations in two passes on the Message Batches
// API: the first looks for them, the second tries to refute each one with code and sources.
// It never changes a lesson. Usage and cost: feitencheck/LESCHECK.md.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { z } from 'zod';
import { MAX_UIT, MAX_ZOEKEN, hoogstens, kosten, pasIn } from './kosten.ts';
import { alsPrompt, bevestigd, citaatKlopt, leesLes, lesMappen, volgorde, type Les } from './les.ts';
import { TOETS, ZOEK } from './prompts.ts';

const Bevindingen = z.object({
  bevindingen: z.array(z.object({
    soort: z.enum(['fout', 'tegenspraak', 'onduidelijk']),
    ernst: z.number().int(),
    bestand: z.string(),
    citaat: z.string(),
    uitleg: z.string(),
    voorstel: z.string(),
  })),
});
const Oordelen = z.object({
  oordelen: z.array(z.object({
    nummer: z.number().int(),
    oordeel: z.enum(['bevestigd', 'deels', 'afgewezen', 'onzeker']),
    ernst: z.number().int(),
    uitleg: z.string(),
    voorstel: z.string(),
    bron: z.string(),
    bewijs: z.enum(['uitgevoerd', 'bron', 'gelezen']),
  })),
});
type Bevinding = z.infer<typeof Bevindingen>['bevindingen'][number];
type Verzoek = Anthropic.Messages.BatchCreateParams.Request;

const { values: opties } = parseArgs({
  options: {
    lessen: { type: 'string', default: '' },
    uit: { type: 'string', default: 'dist/lescheck' },
    max: { type: 'string', default: '3' },
    model: { type: 'string', default: 'claude-sonnet-5-6' },
    tegelijk: { type: 'string', default: '64' },
    minuten: { type: 'string', default: '300' },
    droog: { type: 'boolean', default: false },
  },
});
const root = path.resolve(import.meta.dirname, '../..');
const { uit, model } = opties;
const maxUsd = Number(opties.max);
const stop = Date.now() + Number(opties.minuten) * 60_000;
let uitgegeven = 0;

function bewaar(): void {
  fs.mkdirSync(uit, { recursive: true });
  fs.writeFileSync(path.join(uit, 'results.json'), `${JSON.stringify({ costUsd: Number(uitgegeven.toFixed(4)) })}\n`);
}

async function wacht(client: Anthropic, id: string): Promise<void> {
  for (;;) {
    const batch = await client.messages.batches.retrieve(id);
    if (batch.processing_status === 'ended') return;
    if (Date.now() > stop) throw new Error(`Batch ${id} is still running; its results stay available for 29 days`);
    await new Promise((klaar) => setTimeout(klaar, 60_000));
  }
}

async function ronde(client: Anthropic, verzoeken: Verzoek[]): Promise<Map<string, Anthropic.Message>> {
  const antwoorden = new Map<string, Anthropic.Message>();
  if (verzoeken.length === 0) return antwoorden;
  const batch = await client.messages.batches.create({ requests: verzoeken });
  console.log(`Batch ${batch.id}: ${verzoeken.length} requests`);
  await wacht(client, batch.id);
  for await (const { custom_id, result } of await client.messages.batches.results(batch.id)) {
    if (result.type !== 'succeeded') {
      console.log(`${custom_id}: ${result.type}`);
      continue;
    }
    uitgegeven += kosten(model, result.message.usage);
    antwoorden.set(custom_id, result.message);
  }
  bewaar();
  return antwoorden;
}

/** A long search or code run can pause; send it back until it is done. */
async function rondes(client: Anthropic, verzoeken: Verzoek[]): Promise<Map<string, Anthropic.Message>> {
  const klaar = await ronde(client, verzoeken);
  let open = verzoeken;
  for (let keer = 0; keer < 3; keer += 1) {
    open = open.flatMap((verzoek) => {
      const bericht = klaar.get(verzoek.custom_id);
      if (bericht?.stop_reason !== 'pause_turn') return [];
      const messages = [...verzoek.params.messages, { role: 'assistant' as const, content: bericht.content }];
      return [{ ...verzoek, params: { ...verzoek.params, messages } }];
    });
    for (const [id, bericht] of await ronde(client, open)) klaar.set(id, bericht);
  }
  return klaar;
}

function gelezen<T>(schema: z.ZodType<T>, bericht: Anthropic.Message | undefined): T | undefined {
  const tekst = bericht?.content.findLast((blok) => blok.type === 'text');
  if (bericht?.stop_reason !== 'end_turn' || tekst?.type !== 'text') return undefined;
  try {
    return schema.parse(JSON.parse(tekst.text));
  } catch {
    return undefined;
  }
}

function zoekVerzoek(les: Les): Verzoek {
  const feiten = bevestigd(root, les.code).map((feit) => `- ${feit}`).join('\n') || '(none)';
  return {
    custom_id: les.code.replaceAll('.', '_'),
    params: {
      model,
      max_tokens: MAX_UIT,
      system: ZOEK,
      output_config: { effort: 'high', format: zodOutputFormat(Bevindingen) },
      messages: [{ role: 'user', content: `Lesson ${les.code}.\n\n${alsPrompt(les)}\n\nAlready checked:\n${feiten}` }],
    },
  };
}

/** Small findings skip the second pass: in the trial it kept all of them. */
function zwaarste(bevindingen: Bevinding[]): (Omit<Bevinding, 'ernst'> & { nummer: number })[] {
  return bevindingen.flatMap(({ ernst, ...rest }, i) => (ernst >= 2 ? [{ nummer: i + 1, ...rest }] : []));
}

function toetsVerzoek(les: Les, bevindingen: Bevinding[]): Verzoek {
  const lijst = zwaarste(bevindingen);
  return {
    custom_id: les.code.replaceAll('.', '_'),
    params: {
      model,
      max_tokens: MAX_UIT,
      system: TOETS,
      output_config: { effort: 'medium', format: zodOutputFormat(Oordelen) },
      tools: [
        { type: 'web_search_20260318', name: 'web_search', max_uses: MAX_ZOEKEN },
        { type: 'code_execution_20260521', name: 'code_execution' },
      ],
      messages: [{ role: 'user', content: `Lesson ${les.code}.\n\n${alsPrompt(les)}\n\nFindings:\n${JSON.stringify(lijst, null, 2)}` }],
    },
  };
}

function schrijf(les: Les, bevindingen: Bevinding[], oordelen: z.infer<typeof Oordelen>['oordelen']): void {
  const rijen = bevindingen.map((eerste, i) => ({ eerste, tweede: oordelen.find((oordeel) => oordeel.nummer === i + 1) ?? null }));
  fs.writeFileSync(path.join(uit, `${les.code}.json`), `${JSON.stringify({ les: les.code, map: les.map, model, bevindingen: rijen }, null, 2)}\n`);
}

async function controleer(client: Anthropic, lessen: Les[]): Promise<void> {
  const gezocht = await rondes(client, lessen.map(zoekVerzoek));
  const teToetsen = new Map<Les, Bevinding[]>();
  for (const les of lessen) {
    const gevonden = gelezen(Bevindingen, gezocht.get(les.code.replaceAll('.', '_')))?.bevindingen;
    if (!gevonden) {
      console.log(`${les.code}: no usable answer, not written; run it again`);
      continue;
    }
    const echt = gevonden.filter((b) => citaatKlopt(les, b.bestand, b.citaat));
    if (echt.length < gevonden.length) console.log(`${les.code}: ${gevonden.length - echt.length} dropped, quote not in the file`);
    if (echt.length > 0) teToetsen.set(les, echt);
    else schrijf(les, [], []);
  }
  console.log(`First pass done, $${uitgegeven.toFixed(2)} spent so far`);
  const zwaar = [...teToetsen].filter(([, lijst]) => zwaarste(lijst).length > 0);
  const getoetst = await rondes(client, zwaar.map(([les, lijst]) => toetsVerzoek(les, lijst)));
  for (const [les, lijst] of teToetsen) {
    const oordelen = gelezen(Oordelen, getoetst.get(les.code.replaceAll('.', '_')))?.oordelen ?? [];
    schrijf(les, lijst, oordelen);
    const gehouden = oordelen.filter((o) => o.oordeel === 'bevestigd' || o.oordeel === 'deels').length;
    console.log(`${les.code}: ${lijst.length} found, ${zwaarste(lijst).length} read again, ${gehouden} held`);
  }
}

function gevraagd(): Les[] {
  const mappen = lesMappen(root);
  const codes = opties.lessen ? opties.lessen.split(/[\s,]+/).filter(Boolean) : [...mappen.keys()].toSorted(volgorde);
  return codes.filter((code) => !fs.existsSync(path.join(uit, `${code}.json`))).map((code) => {
    const map = mappen.get(code);
    if (!map) throw new Error(`No lesson ${code}`);
    return leesLes(root, code, map);
  });
}

let open = gevraagd();
bewaar();
while (open.length > 0) {
  const geraamd = open.map((les) => ({ code: les.code, hoogstens: hoogstens(model, alsPrompt(les).length) }));
  const nu = new Set(pasIn(geraamd, maxUsd - uitgegeven, Number(opties.tegelijk)));
  console.log(`${open.length} lessons to do, ${nu.size} now, $${uitgegeven.toFixed(2)} of $${maxUsd} spent`);
  if (nu.size === 0 || opties.droog) break;
  await controleer(new Anthropic(), open.filter((les) => nu.has(les.code)));
  open = open.filter((les) => !nu.has(les.code));
}
console.log(`Spent $${uitgegeven.toFixed(2)}`);
