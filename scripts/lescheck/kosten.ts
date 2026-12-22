// Batch prices in dollars per million tokens (half the list price, checked 22 December 2026).
const PRIJS: Record<string, { in: number; uit: number }> = {
  'claude-sonnet-5-6': { in: 1, uit: 5 },
  'claude-opus-5-6': { in: 2, uit: 10 },
};
const ZOEKOPDRACHT = 0.01;

// Most a request can plausibly take: Dutch runs at about 2.5 characters per token, and
// the second pass reads its search results again on every step.
export const MAX_UIT = 32_000;
export const MAX_ZOEKEN = 5;
const EXTRA_IN = 300_000;

export interface Verbruik {
  input_tokens: number;
  output_tokens: number;
  cache_creation_input_tokens?: number | null;
  cache_read_input_tokens?: number | null;
  server_tool_use?: { web_search_requests: number } | null;
}

export function prijs(model: string): { in: number; uit: number } {
  const gevonden = PRIJS[model];
  if (!gevonden) throw new Error(`No price known for ${model}: add it to scripts/lescheck/kosten.ts`);
  return gevonden;
}

export function kosten(model: string, verbruik: Verbruik): number {
  const { in: invoer, uit } = prijs(model);
  const tokensIn = verbruik.input_tokens + 1.25 * (verbruik.cache_creation_input_tokens ?? 0) + 0.1 * (verbruik.cache_read_input_tokens ?? 0);
  const zoeken = (verbruik.server_tool_use?.web_search_requests ?? 0) * ZOEKOPDRACHT;
  return (tokensIn * invoer + verbruik.output_tokens * uit) / 1e6 + zoeken;
}

/** The dearest a lesson can get over both passes. */
export function hoogstens(model: string, tekens: number): number {
  const { in: invoer, uit } = prijs(model);
  const tokensIn = 2 * (tekens / 2.5) + EXTRA_IN;
  return (tokensIn * invoer + 2 * MAX_UIT * uit) / 1e6 + MAX_ZOEKEN * ZOEKOPDRACHT;
}

/** As many lessons, in order, as surely fit in the money left. */
export function pasIn(lessen: { code: string; hoogstens: number }[], geld: number, perKeer: number): string[] {
  const gekozen: string[] = [];
  let over = geld;
  for (const les of lessen.slice(0, perKeer)) {
    if (les.hoogstens > over) break;
    over -= les.hoogstens;
    gekozen.push(les.code);
  }
  return gekozen;
}
