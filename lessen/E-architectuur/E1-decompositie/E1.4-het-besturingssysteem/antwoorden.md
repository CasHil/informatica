# Antwoorden E1.4: Het besturingssysteem

## Opdracht 1

(T1) a tot en met f.

| | Situatie | Taak |
| --- | --- | --- |
| a | Muziek en browser lijken tegelijk te werken | Processor (beurten) |
| b | Een spel mag niet in andermans geheugen schrijven | Geheugen |
| c | Je zet een werkstuk in de map "School" | Bestanden |
| d | Een usb-stick wordt herkend | Apparaten |
| e | Vrije vakjes zoeken voor een nieuw programma | Geheugen |
| f | Vier programma's krijgen even vaak een beurt | Processor |

Veelgemaakte fouten: bij a "Geheugen" (omdat er veel programma's open staan); bij d "Bestanden" (omdat er een stick met bestanden is: het gaat om het herkennen van het apparaat).

## Opdracht 2

**a.** (T1)

| beurt | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| programma | Browser | Muziek | Tekst | Browser | Muziek | Tekst | Browser | Tekst | Browser |

Ronde 1: Browser, Muziek, Tekst. Ronde 2: Browser, Muziek, Tekst. Dan is Muziek klaar (2 beurten). Ronde 3: Browser, Tekst. Dan is Tekst klaar (3 beurten). Ronde 4: Browser alleen.

**b.** (T1) Browser na beurt 9, Muziek na beurt 5, Tekst na beurt 8.

**c.** (T2) Twee beurten (beurt 5 en 6: Muziek en Tekst). Browser heeft beurt 4 en beurt 7.

**d.** (T2) Tekst is klaar na beurt 8, dus na 8 × 10 = 80 milliseconden.

Veelgemaakte fout: Muziek blijft in de rij meetellen na beurt 5, daardoor schuift alles op. Wie klaar is, doet niet meer mee.

## Opdracht 3

**a.** (T2)

| Laag | Wie | Wat gebeurt er |
| --- | --- | --- |
| Toepassingslaag | De muziekapp | Vraagt om het liedje |
| Logische laag | Het besturingssysteem | Zoekt het bestand en geeft de opdracht door aan de opslag |
| Fysieke laag | De opslag en de speaker | De opslag leest het liedje, de speaker maakt geluid |

Het geluid gaat in de praktijk via het besturingssysteem naar de speaker; wie dat in een eigen regel zet, heeft het goed.

**b.** (I) Twee van deze redenen:

- Elke app zou elke soort opslag en speaker moeten kennen. Het besturingssysteem kent ze en regelt het voor iedereen.
- Twee apps kunnen tegelijk naar dezelfde plek schrijven en elkaars bestanden overschrijven (zoals Spel in ronde 1).
- Een app met een fout of kwaadaardige code kan dan niet zomaar bij andermans gegevens.

## Opdracht 4

(T2) De antwoorden verschillen per computer. Let op: het aantal processen is vaak groter dan het aantal programma's dat de leerling zelf geopend heeft, omdat het besturingssysteem er zelf ook veel draait. Bij c verdwijnt het programma uit de lijst en het geheugen dat het gebruikte, komt vrij.

## Opdracht 5

**a.** (T2) De totale tijd per beurt is 10 + 0,1 = 10,1 ms. Verloren: 0,1 / 10,1 = 0,0099, dus **1,0%**.

**b.** (T2) 0,1 / (1 + 0,1) = 0,0909, dus **9,1%**.

**c.** (T2) Met 10 programma's zitten er negen andere programma's tussen twee beurten van het jouwe. Elk kost beurt plus wisselen.
- Beurt van 10 ms: 9 × 10,1 = **90,9 ms**.
- Beurt van 100 ms: 9 × 100,1 = **900,9 ms**, bijna een seconde. Het systeem voelt dan traag, zeker bij typen of muisbewegingen.

**d.** (I) Te korte beurten verspillen tijd aan wisselen (b: 9% weg). Te lange beurten laten de gebruiker wachten, het programma voelt dan traag (c: bijna een seconde). Daarom kiest een besturingssysteem iets daartussen.

**e.** (I) 40 / 4 = 10 programma's per kern. Een extra kern maakt het wisselen niet overbodig: zolang er meer programma's zijn dan kernen, wisselt elke kern nog tussen programma's, alleen minder vaak.

## Opdracht 6

Voorbeelduitvoer (de getallen verschillen per computer en per keer):

```
Mijn procesnummer: 29138
Aantal kernen: 4
```

**a.** (I) Nee, de tweede keer is het procesnummer anders. Elke keer dat je het programma start, maakt het besturingssysteem een nieuw proces met een eigen nummer en eigen geheugen.

**b.** (T2) Er zijn bijna altijd veel meer processen dan kernen (tientallen tot honderden tegenover een paar kernen). Daarom moet het besturingssysteem beurten blijven verdelen.

## Opdracht 7

**a.** (R) Een DBMS (database management system) is het programma dat tussen een app en de gegevensbestanden zit. Het neemt de vraag van de app aan, controleert hem, zoekt de gegevens in de bestanden en geeft het antwoord terug.

**b.** (T1) Het DBMS: logische laag. De cijferapp: toepassingslaag. De bestanden staan op de opslag: fysieke laag.

**c.** (I) Beide apps hoeven niet te weten hoe de bestanden zijn opgebouwd en kunnen tegelijk bij dezelfde gegevens zonder elkaar in de weg te zitten. Het DBMS bewaakt ook wie waarbij mag. Veelgemaakte fout: "de app is sneller": snelheid is hier niet het punt.

## Exit-ticket

1. (T1) Doel 1. De processor wisselt razendsnel van beurt tussen de programma's. Daardoor lijkt het of alles tegelijk gebeurt. Veelgemaakte fouten: "twee processors" of "ze draaien echt tegelijk", zonder het wisselen.
2. (R) Doel 2. Drie van: de processor verdelen over programma's (beurten), het geheugen verdelen, bestanden beheren, apparaten aansturen. Veelgemaakte fouten: "een programma starten" of "virussen tegenhouden" als taak.
3. (R) Doel 3. Het besturingssysteem werkt in de logische laag. Erboven zit de toepassingslaag (de programma's), eronder de fysieke laag (de hardware). Veelgemaakte fout: het besturingssysteem in de fysieke laag zetten.
4. Open vraag: sorteer de briefjes na de les.
