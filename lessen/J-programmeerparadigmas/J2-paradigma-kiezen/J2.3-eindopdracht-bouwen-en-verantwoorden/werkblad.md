# Werkblad J2.3: Eindopdracht: een programma bouwen en je paradigma verantwoorden

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bouwt zelf een programma en legt uit waarom je het zo hebt aangepakt.

## De opdracht

Je kiest een probleem, bouwt een programma en legt uit waarom je dat paradigma koos. Je levert vier dingen in:

1. **De kern**: het programma, in het paradigma dat bij je probleem past.
2. **Een tweede versie** in een ander paradigma: havo van één functie of methode, vwo van de kern. Minstens één van de twee versies is functioneel of objectgeoriënteerd.
3. **De verantwoording**: havo één pagina, vwo anderhalve pagina. Zie "De verantwoording" verderop.
4. **De tests**: in een eigen bestand of onder aan je programma, met de uitkomsten erbij. Een randgeval is een test op de grens, zoals een lege lijst. Bijvoorbeeld: `assert gemiddelde([4, 6]) == 5`.

| | Havo | Vwo |
| --- | --- | --- |
| Kern | minstens 3 functies, of 2 klassen met 3 methoden | minstens 4 functies, of 2 klassen met 4 methoden |
| Tests | 6, waarvan 1 randgeval | 8, waarvan 2 randgevallen |
| Tweede versie | één functie of methode | de kern, plus de wijzigingstest (een nieuwe eis doorvoeren in beide versies en de aangepaste regels tellen, zoals vorige les) |
| Verantwoording | één pagina | anderhalve pagina |

## Vijf problemen

Kies er één. Een eigen idee mag ook, als je docent het goedkeurt: het heeft gegevens en eisen, en past in de uren. Het paradigma kies je pas daarna, met de drie vragen.

### A. Bibliotheek

Een bibliotheek leent boeken uit aan leden.

- Boeken: "De Verdwenen Fiets", "Zeven Sterren", "Het Zwarte Boek", "Wolken boven Zee".
- Leden: Sam, Noor, Daan.

Eisen voor de kern:

1. Een boek uitlenen aan een lid op een dag; dat lukt niet als het al is uitgeleend.
2. Een boek terugbrengen op een dag; je krijgt het aantal dagen dat het weg was.
3. Boete: 21 dagen is gratis, daarna 25 cent per dag.
4. De lijst met boeken die beschikbaar zijn.

### B. Weerdata

Een weerstation meet elke dag temperatuur en regen. Een foute meting heeft temperatuur -99.

```python
dagen = [
    {"datum": "2026-03-01", "temp": 7.5, "regen": 2.0},
    {"datum": "2026-03-02", "temp": 9.0, "regen": 0.0},
    {"datum": "2026-03-03", "temp": -99, "regen": 0.0},
    {"datum": "2026-03-04", "temp": 11.5, "regen": 5.5},
    {"datum": "2026-03-05", "temp": 6.0, "regen": 0.0},
    {"datum": "2026-03-06", "temp": 12.0, "regen": 1.0},
]
```

Eisen voor de kern:

1. De dagen zonder foute meting.
2. De gemiddelde temperatuur van die dagen.
3. De datum van de warmste dag.
4. Het aantal dagen met regen (meer dan 0).

### C. Rooster

Een school heeft een lijst met lessen. Een les heeft een dag, een uur, een docent en een lokaal.

```python
lessen = [
    {"dag": "ma", "uur": 1, "docent": "Boer", "lokaal": "A1"},
    {"dag": "ma", "uur": 1, "docent": "Boer", "lokaal": "B2"},
    {"dag": "ma", "uur": 2, "docent": "Visser", "lokaal": "A1"},
    {"dag": "di", "uur": 1, "docent": "Visser", "lokaal": "A1"},
    {"dag": "di", "uur": 1, "docent": "Smit", "lokaal": "A1"},
    {"dag": "wo", "uur": 3, "docent": "Smit", "lokaal": "C3"},
]
```

Eisen voor de kern:

1. Twee lessen zijn in conflict als ze op dezelfde dag en hetzelfde uur zijn, en dezelfde docent of hetzelfde lokaal hebben.
2. Alle paren lessen in conflict.
3. Is het rooster zonder conflict, ja of nee?
4. Het aantal conflicten per docent.

### D. Spelwereld

Een held en monsters vechten. Elk wezen heeft een naam, levens en een aanvalskracht.

- Held: Noor, 20 levens, aanval 4.
- Monsters: Goblin (10 levens, aanval 3) en Trol (18 levens, aanval 5).

Eisen voor de kern:

1. Een wezen valt een ander aan: de levens van de ander gaan omlaag met de aanvalskracht, niet onder 0.
2. Een wezen is verslagen bij 0 levens.
3. Een gevecht: om beurten aanvallen, de held eerst, tot één kant verslagen is.
4. Wie wint, en met hoeveel levens over.

### E. Bestandsnamen opruimen

Een map bevat bestandsnamen met hoofdletters, dubbele spaties en dubbele bestanden.

```python
namen = ["Foto Zomer 1.JPG", "foto zomer 1.jpg", "Verslag  Final.docx",
         "verslag_final.docx", "Notities Les 3.txt", "foto zomer 2.jpg"]
```

Eisen voor de kern:

1. Kleine letters.
2. Spaties (ook dubbele) worden één onderstreepje.
3. Dubbele namen weg.
4. Een alfabetisch gesorteerde lijst.

## Het planblad (mijlpaal 1)

Ja bij vraag 1 past bij objectgeoriënteerd, bij vraag 2 bij functioneel, bij vraag 3 bij imperatief.

| | Jouw plan |
| --- | --- |
| **1 Probleem** (letter en één zin) | |
| **2 De drie vragen** (ja of nee, met een woord waarom) | Blijven er dingen bestaan die veranderen? ..... Gaan gegevens door een reeks bewerkingen? ..... Is het een vaste volgorde van stappen? ..... |
| **3 Ik kies** (paradigma) **omdat** | |
| **4 Nadeel en alternatief** | Het kost ..... Ook mogelijk: ..... |
| **5 Het tweede paradigma** (welk onderdeel, welk paradigma) | |
| **6 Uren** (kern en tests, tweede versie, verantwoording, controle) | Kern ..... uur, tweede versie ..... uur, verantwoording ..... uur, controle ..... uur |

Paraaf mijlpaal 1: ......................

## De mijlpalen

| # | Mijlpaal | Wanneer | Paraaf docent |
| --- | --- | --- | --- |
| 1 | Plan | in de les | |
| 2 | Kern draait, tests staan (digitaal) | ............ (datum) | |
| 3 | Alles ingeleverd | ............ (datum) | |
| 4 | Gesprek over je werk (5 minuten) | ............ (datum en plek) | |

## De verantwoording

Schrijf in deze volgorde, in je eigen woorden. De keuzekaarten van J2.1 zijn een voorbeeld van de vorm. Je criteria en je nadeel komen uit jouw eigen code: noem steeds de functie of methode waar je het ziet.

1. **Het probleem.** Wat moet het programma doen? Welke van de drie vragen was ja, en waarom?
2. **Mijn keuze.** Ik kies ...  omdat ...
3. **Twee criteria.** Kies er twee van begrijpelijk, wijzigbaar en testbaar. Zeg per criterium waarom je keuze goed past. Begrijpelijk: leest een ander het snel? Wijzigbaar: hoeveel moet je aanpassen? Testbaar: kun je een deel apart testen?
4. **Het nadeel.** Wat kost je keuze? Wat gaat er lastiger?
5. **Het alternatief.** Welk ander paradigma kon ook? Wat zou dat hebben gekost of opgeleverd?
6. **Het bewijs.** Hoeveel tests, en wat laten ze zien? Bij de tweede versie: wat is er gelijk gebleven, wat veranderde, hoeveel regels?
7. **Waar zou ik anders kiezen?** (vwo) Noem één situatie waarin een ander paradigma beter zou zijn.

Gebruik geen zwakke argumenten als reden, zoals "het is nieuwer", "ik ken alleen dit" of "het is altijd sneller".

## Checklist voor het inleveren

- [ ] Het programma draait en geeft de uitkomst die in je tests staat.
- [ ] Minstens zes (havo) of acht (vwo) tests, met de uitkomsten erbij.
- [ ] Het tweede paradigma voor één onderdeel (havo) of de kern (vwo).
- [ ] Vwo: de wijzigingstest, met het aantal regels per versie.
- [ ] De verantwoording noemt het probleem, twee criteria, een nadeel, een alternatief en het bewijs.
- [ ] Mijn logboek is ingevuld.
- [ ] Ik kan elke regel van mijn programma uitleggen.

## Waarop word je beoordeeld

Zeven onderdelen, samen 100 punten. Elk onderdeel krijgt een niveau van 0 tot en met 3; niveau 2 wordt van iedereen verwacht.

| # | Onderdeel | Punten | Niveau 2 |
| --- | --- | --- | --- |
| 1 | Probleem en keuze | 15 | De drie vragen zijn toegepast op jouw probleem en je keuze volgt daaruit |
| 2 | De afweging in je verantwoording | 20 | Twee criteria met een reden, een echt nadeel en een alternatief |
| 3 | Het programma werkt | 20 | Alle kerneisen werken in de gewone gevallen en je haalt het minimum uit de tabel bovenaan |
| 4 | Het paradigma echt gebruikt | 15 | Je wijst het kenmerk van het paradigma in je code aan |
| 5 | Tests | 10 | Havo zes tests met één randgeval, vwo acht met twee; uitgevoerd, met de uitkomst erbij |
| 6 | Vergelijking met de tweede versie | 10 | Dezelfde uitkomst en een verschil dat in de code te zien is; vwo ook de wijzigingstest |
| 7 | Uitleg van je werk in een gesprek | 10 | Je legt in eigen woorden uit wat een regel doet en waarom hij er staat |

In de tabel hierboven staat wat je voor niveau 2 laat zien. Een verantwoording zonder nadeel of alternatief haalt bij onderdeel 2 hoogstens niveau 1.

Wat je voor niveau 1 en 3 laat zien, staat hieronder.

| Onderdeel | 1 Begin | 3 Sterk (alles van niveau 2, en) |
| --- | --- | --- |
| 1 Probleem en keuze | Je beschrijft het probleem en de drie vragen, maar je keuze volgt er niet uit | Je zegt waar twee vragen ja krijgen of je twijfelt, en wat dat voor je keuze betekent |
| 2 De afweging | Eén criterium met reden, of geen nadeel of alternatief | Je werkt uit wat het alternatief kost of oplevert. Vwo: je noemt ook wanneer je anders kiest |
| 3 Het programma werkt | Niet alle kerneisen werken, of je haalt het minimum niet | Randgevallen en foute invoer gaan ook goed |
| 4 Het paradigma echt gebruikt | Het lijkt op het paradigma, maar je gebruikt het kenmerk niet | Overal in je programma, en je noemt het kenmerk bij de naam |
| 5 Tests | Alleen gewone gevallen, of niet alle tests uitgevoerd | De tests draaien ook op je tweede versie, en bij een fout zeg je waar je zoekt |
| 6 Vergelijking | Je tweede versie werkt niet of geeft een andere uitkomst | Je vergelijkt met cijfers (regels, tests, tijd) en je conclusie klopt daarmee |
| 7 Uitleg in het gesprek | Je zegt wat er staat, maar niet waarvoor | Je voorspelt wat er gebeurt als een regel of de invoer verandert |

Cijfer = 1 + 9 × (punten : 100). Hoe zwaar het cijfer meetelt, staat in het PTA van je school.

## Regels over eigen werk

1. Hulp vragen om iets te begrijpen mag altijd: aan je docent, een klasgenoot of de documentatie. Of een AI-hulp ook mag, zegt je docent.
2. Code en tekst van iemand anders of van een AI-hulp neem je niet over. Een kort stukje dat je hebt gevonden (hoogstens vijf regels) mag alleen met de bron in je logboek.
3. In het gesprek leg je uit wat je hebt gebouwd. Wie dat kan, heeft het zelf gemaakt.

## Klaar met alles? (extra)

Bedenk een nieuwe eis waarbij je tweede versie het wint van je kern. Voer hem in allebei door en tel de aangepaste regels. Bestaat zo'n eis niet? Leg uit waarom.

## Logboek

| Datum | Wat ik deed | Hoe lang | Wat ik thuis doe |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Planblad, hint 1.** Kijk bij je probleem: wat moet het programma onthouden nadat er iets gebeurd is?
- **Planblad, hint 2.** Onthoudt het programma niets? Kijk dan of de gegevens door een reeks bewerkingen gaan.
- **Programma, hint 1.** Begin met de gegevens en eis 1. Test die voordat je aan eis 2 begint.
- **Programma, hint 2.** Schrijf één functie of klasse, roep hem aan en print de uitkomst. Vergelijk met wat jij verwacht.
- **Verantwoording, hint 1.** Weet je geen nadeel? Vraag je af wat iemand zegt die anders zou kiezen.
- **Klaar met alles, hint 1.** Welke eis zou je eerste versie op veel plekken raken?
