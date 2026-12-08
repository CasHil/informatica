# Antwoorden B3.3: Automaten die invoer herkennen

Alle woorden zijn nagerekend met een kort Python-script waarin de tabellen een dictionary zijn.

## Slide 2 en de ontdekking

- Slide 2: 3 keer 2 is 6 overgangen.
- Geheime automaat: een even aantal a's wordt geaccepteerd (b doet niets). ab nee, aa ja, b ja, a nee, aba ja, baab ja, bbb ja. Slide 4: baabab heeft drie a's: nee. Slide 9: abbaab heeft drie a's: afgewezen.

## Opdracht 1

**a.** (T1) De ring om **b**. aab: ja. aba: nee. Het lege woord: nee (je blijft in niet b).

**b.** (T1) De ring om **niet b**. aab: nee. baa: ja. Het lege woord: ja.

![Ring om b](figuren/eindigt-op-b-eind.svg)

**c.** (T2) Het lege woord. Het eindigt niet op a, maar je staat in niet b, dus het wordt geaccepteerd. De automaat accepteert dus "woorden die niet op b eindigen", en dat is iets anders dan "woorden die op a eindigen". Voor die tweede regel heb je een derde toestand nodig; de begintoestand krijgt dan geen ring.

## Opdracht 2

**a.** (T1)

| woord | toestand aan het eind | geaccepteerd of afgewezen |
| --- | --- | --- |
| het lege woord | even | geaccepteerd |
| aab | even | geaccepteerd |
| bab | oneven | afgewezen |
| abab | even | geaccepteerd |
| baaba | oneven | afgewezen |
| bbb | even | geaccepteerd |

**b.** (T2) Alle woorden met een even aantal a's (nul telt ook als even, dus het lege woord en bbb horen erbij).

## Opdracht 3

**a.** (T1) abbaab: ja (start, start, b, bb, bb, bb, bb). baba: nee (eindigt in start). bab: nee (eindigt in b). bba: ja (bb blijft bb).

**b.** (T2) Alle woorden waarin twee b's direct achter elkaar staan.

**c.** (I) Zodra je bb gezien hebt, kan er niets meer misgaan: het woord bevat bb en dat blijft zo. Daarom gaan zowel a als b terug naar bb.

Veelgemaakte fout: "woorden die op bb eindigen". Het woord bba laat zien dat dat niet klopt.

## Opdracht 4

**a tot en met d.** (T1)

| regel | toestand(en) met een ring |
| --- | --- |
| a. precies één a | een |
| b. geen a | nul |
| c. minstens één a | een en meer (twee ringen) |
| d. twee of meer a's | meer |

![Ring om een](figuren/tel-a-een.svg)

**e.** (T2) bab heeft één a, dus ja. aab heeft twee a's, dus nee (meer). bbb heeft geen a, dus nee. Alleen bab wordt geaccepteerd.

## Opdracht 5 (vwo)

**a.** (T2) Begintoestand: start. Ring: goed.

**b.** (T2)

| Toestand | a | b |
| --- | --- | --- |
| start | goed | fout |
| goed | goed | goed |
| fout | fout | fout |

**c.** (T1) 3 keer 2 is 6 overgangen.

![Begint met a](figuren/begint-met-a.svg)

**d.** (T1) ab: ja. ba: nee. aab: ja. Het lege woord: nee (je blijft in start, geen eindtoestand).

**e.** (I) Als het woord met b begint, is het al afgewezen, wat er ook op volgt. Toch moet elke toestand voor elk symbool een pijl hebben (B3.2). In fout blijf je hangen: je komt er nooit meer uit.

Veelgemaakte fout: twee toestanden, zonder fout. Dan heeft start bij b geen overgang.

## Opdracht 6

(I) Eigen antwoord. Voorbeeld: "een even aantal tekens". Twee toestanden, even (begin, ring) en oneven; zowel a als b gaat naar de andere toestand. Controleer: een begintoestand, minstens één ring, per toestand per symbool precies één pijl, en de testwoorden kloppen.

## Exit-ticket

1. (T1) Doel 1. abbaab: start, start, b, bb, bb, bb, bb. De automaat **accepteert** het woord. Veelgemaakte fouten: nee (de leerling stopt bij de eerste a, of telt de lengte).
2. (T2) Doel 2. Alle woorden met twee b's direct achter elkaar. Veelgemaakte fout: "woorden die op bb eindigen" (bba wordt ook geaccepteerd).
3. (T2) Doel 3. **zacht** en **fel**. Uit krijgt geen ring: de lamp begint uit en brandt dan niet. Veelgemaakte fouten: alleen fel (de leerling vergeet zacht), of alle drie.
