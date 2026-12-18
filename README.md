# Informatica havo/vwo

Kant-en-klare lessen voor het hele examenprogramma informatica: per les een Slidev-deck met animaties en interactieve onderdelen, een lesplan, een werkblad en de antwoorden.

- [curriculum.md](curriculum.md): alle lessen, met eindtermen, niveau en status.
- [lesmodel.md](lesmodel.md): hoe elke les is opgebouwd en waar een reviewer op let.
- Voorbeeldles: [B1.3 Binair zoeken](lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/lesplan.md).

## Een les geven

```bash
git clone --recurse-submodules https://github.com/CasHil/informatica && cd informatica
npm install                               # één keer
(cd slidev-brand/theme && npm install) # één keer
npm run les -- B1.3                       # opent het deck in de browser
```

In het deck: pijltje rechts voor de volgende klik, `o` voor het overzicht, en de presentatorweergave met notities staat op `/presenter`. De sprekersnotities zeggen per slide welke fase het is en hoe laat je daar ongeveer bent.

`npm run pdf -- B1.3` maakt een pdf van het deck, `npm run bouw -- B1.3` een website die je zonder internet kunt openen. Het werkblad en de antwoorden zijn Markdown; print ze vanuit je editor of zet ze om naar pdf.

## De site

`npm run site` bouwt alle lessen als website in `dist/site/` (open daarna `dist/site/index.html` via een lokale server, bijvoorbeeld `npx serve dist/site`). `npm run publiceer` zet hem op Cloudflare Pages. Zie `AGENTS.md`, kopje "Public site".

