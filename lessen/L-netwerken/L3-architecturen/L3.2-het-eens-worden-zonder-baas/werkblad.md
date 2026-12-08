# Werkblad L3.2: Het eens worden zonder baas

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je hebt `consensus.py` en `knopen.py` in dezelfde map. In `knopen.py` schrijf je twee functies. Twee simulaties staan klaar:

- `proef(n, drempel, uitval)`: Sam en Noor vragen tegelijk alle `n` knopen om de laatste kaart. Elke knoop die nog werkt zegt ja tegen de eerste die vraagt. Wie minstens `drempel` ja's heeft, denkt dat hij de kaart heeft. De simulatie draait 10000 keer en laat zien hoe vaak de kaart **dubbel verkocht** is, **een koper** heeft of **niemand**.
- `pat_kans(n, kandidaten, uitval)`: meerdere knopen willen tegelijk leider zijn (voor opdracht 5).

## Opdracht 1: samen bouwen

**a.** (schrijven) Typ `meerderheid(n)` van slide 13. Welk getal geeft `meerderheid(4)`? ........

**b.** (schrijven) Typ `kan_besluiten(n, uitgevallen)` van slide 14. Wat geeft `kan_besluiten(5, 3)`? ........

**c.** (traceren) Draai `proef(5, 2)` en `proef(5, 3)`.

| drempel | dubbel verkocht | een koper | niemand |
| --- | --- | --- | --- |
| 2 | | | |
| 3 | | | |

## Opdracht 2: de tabel

**a.** (schrijven) Schrijf een lus over `n` van 3 tot en met 9 die voor elke `n` print: de meerderheid en het grootste aantal knopen dat mag uitvallen. Vul de tabel in.

| n | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| meerderheid | | | | | | | |
| hoogstens uit | | | | | | | |

**b.** (uitleggen) Kijk naar 3 en 4, naar 5 en 6 en naar 7 en 8. Wat valt je op? Waarom is een vierde knoop bij drie knopen geen goede koop?

........................................................................................

........................................................................................

## Opdracht 3: de drempel kiezen

**a.** (traceren) Draai `proef(5, drempel)` voor drempel 1 tot en met 5 (zonder uitval) en vul de tabel in.

| drempel | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| dubbel verkocht | | | | | |
| een koper | | | | | |
| niemand | | | | | |

**b.** (traceren) Draai `proef(5, 3, uitval)` voor uitval 0, 1, 2 en 3.

| uitval | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| dubbel verkocht | | | | |
| een koper | | | | |
| niemand | | | | |

**c.** (uitleggen) Welke drempel is het laagste dat nooit dubbel verkoopt? Waarom kies je niet een hogere drempel, bijvoorbeeld 5? Gebruik de getallen.

........................................................................................

........................................................................................

**d.** (uitleggen) Bij uitval 1 is `kan_besluiten(5, 1)` waar, maar `proef(5, 3, 1)` geeft toch bij ongeveer vier op de tien keer "niemand". Hoe kan dat? Wat moeten Sam en Noor dan doen?

........................................................................................

## Opdracht 4: op papier

**a.** Een bedrijf heeft drie servers en overweegt er een vierde bij te kopen. Wat levert de vierde server op voor het aantal servers dat mag uitvallen? Wat kost hij?

........................................................................................

**b.** Vijf knopen. De verbinding breekt: drie knopen zitten links, twee rechts. Welke kant kan nog een besluit nemen? Wat gebeurt er met Sam (links) en Noor (rechts) als ze allebei de kaart willen?

........................................................................................

**c.** Hetzelfde met vier knopen die in twee en twee breken. Wat gebeurt er? Wat zegt dat over een even aantal knopen?

........................................................................................

## Opdracht 5: twee leiders tegelijk (verdieping)

Soms willen twee knopen tegelijk de leider zijn. Elke kandidaat stemt op zichzelf, elke andere knoop stemt op een willekeurige kandidaat. Wie een meerderheid van alle `n` knopen heeft, wint. Haalt niemand het, dan is er een **patstelling** en volgt een nieuwe ronde.

**a.** (traceren) Draai `pat_kans(n, 2)` voor n van 3 tot en met 8 en vul de tabel in.

| n | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- |
| patstelling (%) | | | | | | |
| gemiddeld aantal rondes | | | | | | |

**b.** (uitleggen) Wat valt je op bij oneven en even `n`? Leg uit waarom twee kandidaten bij oneven `n` nooit een patstelling krijgen.

........................................................................................

........................................................................................

**c.** (uitleggen) Draai ook `pat_kans(5, 3)`. Wat gebeurt er met de kans op patstelling bij drie kandidaten? In het echt wachten knopen een willekeurige tijd voor ze zich kandidaat stellen. Waarom helpt dat?

........................................................................................

## Opdracht 6: lezen en schrijven (extra)

Een lijst staat op 5 knopen. Een **schrijfactie** moet W knopen bereiken, een **leesactie** vraagt R knopen en neemt het nieuwste antwoord. De lezer moet zeker minstens één knoop zien die de laatste schrijfactie kent.

**a.** Welke combinaties (W, R) zijn veilig? Zet een kruisje bij veilig.

| W | R | R + W | veilig? |
| --- | --- | --- | --- |
| 3 | 3 | | |
| 4 | 2 | | |
| 2 | 3 | | |
| 3 | 2 | | |
| 1 | 5 | | |
| 2 | 4 | | |

**b.** Welke regel in R, W en n geeft veilig? Leg uit met de gedeelde knoop van slide 9.

........................................................................................

**c.** Een webwinkel schrijft zelden en leest vaak. Welke combinatie (W, R) kiest hij, en wat kost dat bij een uitval?

........................................................................................
