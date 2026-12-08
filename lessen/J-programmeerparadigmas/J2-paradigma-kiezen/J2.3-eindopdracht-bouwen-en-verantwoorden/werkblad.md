# Werkblad J2.3: Eindopdracht, bouwen en de keuze verantwoorden

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De opdracht

Je kiest een probleem, bouwt het programma en verantwoordt je keuze van een paradigma. Je levert in:

1. **De kern**: het programma, in het paradigma dat bij je probleem past.
2. **Een tweede versie van één onderdeel**: havo één functie of methode, vwo de kern. De regel: minstens één van de twee versies is functioneel of objectgeoriënteerd.
3. **De verantwoording**: havo één pagina, vwo anderhalve pagina, met de vijf dingen van de les.
4. **De tests**: de tests staan in een eigen bestand of onder aan je programma, met de uitkomst.

| | Havo | Vwo |
| --- | --- | --- |
| Kern | minstens 3 functies, of 2 klassen met 3 methoden | minstens 4 functies, of 2 klassen met 4 methoden |
| Tests | 6, waarvan 1 randgeval | 8, waarvan 2 randgevallen |
| Tweede versie | één functie of methode | de kern, plus de wijzigingstest |
| Verantwoording | één pagina | anderhalve pagina |

## Vijf problemen

Kies er één, of kom met een eigen idee dat ik goedkeur (het moet haalbaar zijn in de uren hierboven en gegevens en eisen hebben). Het paradigma kies je niet vooraf: dat volgt uit je antwoord op de drie vragen.

### A. Bibliotheek

Een bibliotheek leent boeken uit aan leden.

- Boeken: "De Verdwenen Fiets", "Zeven Sterren", "Het Zwarte Boek", "Wolken boven Zee".
- Leden: Sam, Noor, Daan.

Kern-eisen:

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

Kern-eisen:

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

Kern-eisen:

1. Twee lessen zijn in conflict als ze op dezelfde dag en hetzelfde uur zijn, en dezelfde docent of hetzelfde lokaal hebben.
2. Alle paren lessen in conflict.
3. Is het rooster zonder conflict, ja of nee?
4. Het aantal conflicten per docent.

### D. Spelwereld

Een held en monsters vechten. Elk wezen heeft een naam, levens en een aanvalskracht.

- Held: Noor, 20 levens, aanval 4.
- Monsters: Goblin (10 levens, aanval 3) en Trol (18 levens, aanval 5).

Kern-eisen:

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

Kern-eisen:

1. Kleine letters.
2. Spaties (ook dubbele) worden één onderstreepje.
3. Dubbele namen weg.
4. Een alfabetisch gesorteerde lijst.

## Het planblad (mijlpaal 1)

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

Schrijf in deze volgorde. Een zin per regel is genoeg; gebruik je eigen woorden.

1. **Het probleem.** Wat moet het programma doen? Welke van de drie vragen was ja, en waarom?
2. **Mijn keuze.** Ik kies ...  omdat ...
3. **Twee criteria.** Kies er twee van begrijpelijk, wijzigbaar en testbaar. Zeg per criterium waarom je keuze goed past.
4. **Het nadeel.** Wat kost je keuze? Wat gaat er lastiger?
5. **Het alternatief.** Welk ander paradigma kon ook? Wat zou dat hebben gekost of opgeleverd?
6. **Het bewijs.** Hoeveel tests, en wat laten ze zien? Bij de tweede versie: wat is er gelijk gebleven, wat veranderde, hoeveel regels?
7. **(vwo) Waar zou ik anders kiezen?** Noem één situatie waarin een ander paradigma beter zou zijn.

Zwakke argumenten ("het is nieuwer", "ik ken alleen dit", "het is altijd sneller") noem je niet als reden.

## Checklist voor het inleveren

- [ ] Het programma draait en geeft de uitkomst die in je tests staat.
- [ ] Minstens zes (havo) of acht (vwo) tests, met de uitkomsten erbij.
- [ ] Het tweede paradigma voor één onderdeel (havo) of de kern (vwo).
- [ ] Vwo: de wijzigingstest, met het aantal regels per versie.
- [ ] De verantwoording heeft de vijf dingen: probleem, twee criteria, nadeel, alternatief, bewijs.
- [ ] Mijn logboek is ingevuld.
- [ ] Ik kan elke regel van mijn programma uitleggen.

## Waarop word je beoordeeld

Zeven onderdelen, samen 100 punten. Elk onderdeel krijgt een niveau van 0 tot en met 3; niveau 2 is wat ik van iedereen verwacht.

| # | Onderdeel | Punten |
| --- | --- | --- |
| 1 | Probleem en keuze | 15 |
| 2 | De afweging in je verantwoording | 20 |
| 3 | Het programma werkt | 20 |
| 4 | Het paradigma echt gebruikt | 15 |
| 5 | Tests | 10 |
| 6 | Vergelijking met de tweede versie | 10 |
| 7 | Uitleg van je werk in een gesprek | 10 |

Cijfer = 1 + 9 × (punten : 100). Hoe zwaar het cijfer meetelt, staat in het PTA van je school.

## Regels over eigen werk

1. Hulp vragen om iets te begrijpen mag altijd: aan mij, een klasgenoot, de documentatie. Of daar ook een AI-hulp bij mag, zegt je docent.
2. Code en tekst van iemand anders of van een AI-hulp neem je niet over. Een kort stukje dat je hebt gevonden (hoogstens vijf regels) mag alleen met de bron in je logboek.
3. In het gesprek leg je uit wat je hebt gebouwd. Wie dat kan, heeft het zelf gemaakt.

## Logboek

| Datum | Wat ik deed | Hoe lang | Wat ik thuis doe |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
