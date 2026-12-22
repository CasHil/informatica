# Lesson check

`scripts/lescheck/` reads whole lessons for factual mistakes, contradictions and unclear explanations. It changes nothing: it writes one JSON file per lesson with every finding and a second reader's verdict on it.

1. **First pass:** reads all files of a lesson, recomputes the numbers, traces the code and solves the exercises. A finding whose quote isn't literally in the file is dropped.
2. **Second pass:** tries to refute each finding, by running the code and looking up sources. Only `bevestigd` and `deels` count.

Facts already confirmed in `rapport-<domein>.jsonl` are passed along, so they aren't reported again.

```bash
npm install --no-save @anthropic-ai/sdk@1.24.0 zod@4.6.7
node scripts/lescheck/lescheck.ts --droog                          # how many lessons fit, spends nothing
node scripts/lescheck/lescheck.ts --lessen B1.3,D1.5 --max 1      # spends at most about $1
```

- `--uit` is the folder for the results (default `dist/lescheck`). A lesson that already has a file there is skipped, so a run that stopped can go on.
- `--max` is the budget in dollars. A lesson only starts when its highest estimated cost still fits.
- `--model` is `claude-sonnet-5-6` or `claude-opus-5-6`; prices are in `kosten.ts`.

It normally runs in GitHub Actions, in CasHil/cashil.dev ("Lesson check", started by hand).
