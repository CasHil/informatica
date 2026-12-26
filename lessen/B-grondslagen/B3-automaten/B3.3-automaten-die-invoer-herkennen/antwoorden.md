# Antwoorden B3.3: Automaten die invoer goedkeuren of afkeuren

Alle woorden zijn nagerekend met een kort Python-script waarin de tabellen een dictionary zijn.

## Slides

- Slide 2: 3 keer 2 is 6 overgangen.
- De geheime automaat (slide 3) accepteert een even aantal a's; b doet niets. ab nee, aa ja, b ja, a nee, aba ja, baab ja, bbb ja.
- Slide 4: baabab heeft drie a's, dus nee.
- Slide 9: abbaab heeft drie a's, dus afgewezen.

## Opdracht 1

**a.** (T1) Om **b**.

**b.** (T1) aab: ja. aba: nee. Het lege woord: nee (je blijft in niet b).

![Ring om b](figuren/eindigt-op-b-eind.svg)

**c.** (T1) Om **niet b**.

**d.** (T1) aab: nee. baa: ja. Het lege woord: ja.

**e.** (T2) Het lege woord. Het eindigt niet op a, maar je blijft in niet b, dus het wordt geaccepteerd. Deze automaat accepteert "woorden die niet op b eindigen", en dat is iets anders dan "woorden die op a eindigen". Voor die tweede regel mag de begintoestand geen ring hebben. Dat kan met twee toestanden: niet a (begintoestand, geen ring) en a (ring). Bij a ga je altijd naar a, bij b altijd naar niet a.

## Opdracht 2

**a.** (T1)

| woord | toestand aan het eind | geaccepteerd of afgewezen? |
| --- | --- | --- |
| het lege woord | even | geaccepteerd |
| aab | even | geaccepteerd |
| bab | oneven | afgewezen |
| abab | even | geaccepteerd |
| baaba | oneven | afgewezen |
| bbb | even | geaccepteerd |

**b.** (T2) Alle woorden met een even aantal a's. Nul is ook even, dus het lege woord en bbb horen erbij.

## Opdracht 3

**a.** (T1) abbaab: ja (start, start, b, bb, bb, bb, bb). baba: nee (eindigt in start). bab: nee (eindigt in b). bba: ja (eindigt in bb).

**b.** (T2) Alle woorden waarin twee b's direct na elkaar staan.

Veelgemaakte fout: "woorden die op bb eindigen". Het woord bba laat zien dat dat niet klopt.

**c.** (I) Zodra je bb gezien hebt, bevat het woord bb, wat er ook nog volgt. Daarom blijf je bij a en bij b in bb.

## Opdracht 4

**a.** (T1)

| je wilt de woorden met … | toestand(en) met een ring |
| --- | --- |
| precies één a | een |
| geen a | nul |
| minstens één a | een en meer (twee ringen) |
| twee of meer a's | meer |

![Ring om een](figuren/tel-a-een.svg)

**b.** (T2) Alleen bab. bab heeft één a en eindigt in een. aab heeft twee a's en eindigt in meer. bbb heeft geen a en eindigt in nul.

## Opdracht 5 (vwo)

**a.** (T1) start.

**b.** (T2) goed.

**c.** (T2)

| Toestand | a | b |
| --- | --- | --- |
| start | goed | fout |
| goed | goed | goed |
| fout | fout | fout |

**d.** (T1) 3 keer 2 is 6 overgangen.

![Begint met a](figuren/begint-met-a.svg)

**e.** (T1) ab: ja. ba: nee. aab: ja. Het lege woord: nee (je blijft in start, en dat is geen eindtoestand).

**f.** (I) Begint het woord met b, dan is het afgewezen, wat er ook volgt. Toch moet elke toestand voor elk symbool een pijl hebben (B3.2). Uit fout kom je nooit meer weg.

Veelgemaakte fout: twee toestanden, zonder fout. Dan heeft start bij b geen overgang.

## Opdracht 6

**a.** (I) Eigen antwoord. Voorbeeld bij "een even aantal symbolen": twee toestanden, even (begintoestand, ring) en oneven. Zowel a als b brengt je naar de andere toestand. Controleer: een begintoestand, minstens één ring, per toestand per symbool precies één pijl, en de testwoorden kloppen. Bij "een even aantal a's én een even aantal b's" heb je vier toestanden nodig: even of oneven a's, en even of oneven b's. a wisselt het eerste, b het tweede. De toestand even-even is de begintoestand en heeft de ring.

**b.** (I) Hij accepteert nu precies de woorden die hij eerst afwees. Het lezen verandert niet: elk woord eindigt in dezelfde toestand, alleen het antwoord draait om. Dit werkt bij elke automaat met per toestand per symbool precies één pijl. Ontbreekt er een pijl, dan loopt de automaat vast en zegt hij beide keren nee.

## Exit-ticket

1. (T1) Doel 1. abbaab: start, start, b, bb, bb, bb, bb. De automaat **accepteert** het woord. Veelgemaakte fout: nee (de leerling stopt bij de eerste a, of telt de lengte).
2. (T2) Doel 2. Alle woorden met twee b's direct na elkaar. Veelgemaakte fout: "woorden die op bb eindigen" (bba wordt ook geaccepteerd).
3. (T2) Doel 3. **zacht** en **fel**. Uit krijgt geen ring: de lamp begint uit en brandt dan niet. Veelgemaakte fouten: alleen fel (de leerling vergeet zacht), of alle drie.
