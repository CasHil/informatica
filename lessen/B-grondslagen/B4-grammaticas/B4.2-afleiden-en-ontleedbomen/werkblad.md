# Werkblad B4.2: Woorden maken met een grammatica: afleiden en ontleedbomen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bouwt een som op volgens vaste regels en tekent wat bij elkaar hoort.

De regels van de **Rekentaal** (startsymbool SOM):

```text
SOM    → TERM | TERM + SOM
TERM   → CIJFER | CIJFER * TERM
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

> **Zo werkt het.** In een afleiding vervang je in elke stap het meest linkse hoofdletterwoord. In een ontleedboom staan de terminals onderaan: de bladeren. Lees je de bladeren van links naar rechts, dan krijg je het woord.

> **Rekenen met de boom.** Je rekent van onder naar boven: wat onder een symbool hangt, moet klaar zijn voordat je met dat symbool verder kunt. In 2+3\*4 hangt 3\*4 onder de SOM na de plus. Dus eerst 3\*4, dan pas de plus.

## Opdracht 1: leid 3\*2+4 af en teken de boom

**a.** Leid het woord **3\*2+4** af. Vul de tabel in; de eerste drie stappen staan er al.

| stap | regel die je gebruikt | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | SOM |
| 1 | SOM → TERM + SOM | TERM + SOM |
| 2 | TERM → CIJFER * TERM | CIJFER * TERM + SOM |
| 3 | CIJFER → 3 | 3 * TERM + SOM |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | | |
| 8 | | |

**b.** Teken hieronder de ontleedboom van 3\*2+4. Zet SOM bovenaan. Hang bij elke stap uit de tabel de nieuwe symbolen onder het symbool dat je vervangt.

&nbsp;

&nbsp;

&nbsp;

&nbsp;

&nbsp;

**c.** Welk stuk van het woord reken je als eerste uit? ..................

**d.** Wat is de uitkomst? ........

## Opdracht 2: lees de boom

Dit is de boom van een woord. Hij groeit naar rechts: wat aan een lijntje hangt, hoort onder het symbool waar dat lijntje begint.

```text
SOM
├─ TERM
│  └─ CIJFER
│     └─ 6
├─ +
└─ SOM
   └─ TERM
      ├─ CIJFER
      │  └─ 2
      ├─ *
      └─ TERM
         └─ CIJFER
            └─ 3
```

**a.** Welk woord staat in de bladeren? Lees ze van boven naar beneden. ..................

**b.** Welk stuk moet klaar zijn voordat je de plus kunt uitrekenen? ..................

**c.** Wat is de uitkomst van het woord? ........

## Opdracht 3: kun je een boom maken?

Probeer van elk woord een boom te maken met de regels van de Rekentaal. Loop je vast, probeer dan eerst een andere regel. Lukt het met geen enkele regel, schrijf dan op waar het vastloopt. Lukt het wel, zet dan een streepje in de laatste kolom.

| woord | boom: ja of nee? | waar loopt het vast? |
| --- | --- | --- |
| 4\*5\*6 | | |
| \*4+5 | | |
| 4+5+6 | | |
| 4\*\*5 | | |
| 45 | | |

## Opdracht 4: je eigen woord (havo)

**a.** Bedenk een woord van de Rekentaal met drie cijfers, één plusteken en één sterretje, maar niet 3\*2+4. ..................

**b.** Leid je woord af en teken de boom, op de achterkant.

**c.** Ruil met je buur, of controleer thuis je eigen afleiding: is in elke stap het meest linkse hoofdletterwoord vervangen?

**d.** Wat is de uitkomst van het woord? ........

## Opdracht 5: twee bomen voor één woord (vwo)

Een andere grammatica, met aftrekken:

```text
SOM    → SOM - SOM | CIJFER
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** Teken op de achterkant twee verschillende ontleedbomen voor het woord **8-3-2**.

**b.** Reken met elke boom de uitkomst uit. Boom 1: ........ Boom 2: ........

**c.** Zo'n grammatica heet **dubbelzinnig**. Leg in twee zinnen uit waarom dat voor een computer een probleem is.

..................................................................................

..................................................................................

## Opdracht 6: dezelfde woorden, een andere grammatica (extra)

In de vorige les (opdracht 4, de Somtaal uitbreiden) maakte je deze grammatica:

```text
SOM    → CIJFER | CIJFER + SOM | CIJFER * SOM
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** Teken de boom van **3\*4+5** met deze grammatica, op de achterkant.

**b.** Welk stuk moet je als eerste uitrekenen, en wat is dan de uitkomst? ..................

**c.** Wat is de uitkomst van 3\*4+5 met de Rekentaal? ........

**d.** Beide grammatica's maken precies dezelfde woorden. Wat is dan toch het verschil?

..................................................................................

## Opdracht 7: Python bouwt een boom (extra)

Hiervoor heb je een computer met Python nodig, bijvoorbeeld Thonny.

**a.** Typ deze twee regels en draai ze. Python bouwt dan zelf de boom van `3*2+4`, als tekst.

```python
import ast
print(ast.dump(ast.parse("3*2+4", mode="eval"), indent=2))
```

Welk stuk reken je als eerste uit? Klopt dat met je boom uit opdracht 1? ..................

**b.** Wat verwacht je dat er gebeurt als je `4**5` en `*4+5` elk apart in de shell typt (het venster onderaan in Thonny)? Typ ze daarna en schrijf op wat er gebeurt.

Verwachting: ..................  Uitkomst: ..................

**c.** `4**5` hoort niet bij de Rekentaal. Wat zegt dat over de taal van Python?

..................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk in de laatste regel die is ingevuld. Welk hoofdletterwoord staat het meest links?
- **Opdracht 1, hint 2.** In stap 4 vervang je TERM. Achter het sterretje komt nog één cijfer. Welke regel van TERM past dan?
- **Opdracht 2, hint 1.** De bladeren zijn de regels waar niets meer onder hangt.
- **Opdracht 2, hint 2.** Reken eerst het stuk uit dat onder één TERM met een sterretje hangt.
- **Opdracht 3, hint 1.** Met welk teken kan een SOM beginnen? Kijk ook wat er na een sterretje mag komen.
- **Opdracht 3, hint 2.** Begin bij SOM. Staat er een plus in het woord, gebruik dan eerst SOM → TERM + SOM.
- **Opdracht 4, hint 1.** Kies eerst drie cijfers. Zet daarna de plus en het sterretje ertussen.
- **Opdracht 4, hint 2.** Je eerste stap is altijd SOM → TERM + SOM, want je woord heeft een plus.
- **Opdracht 5, hint 1.** Bij de eerste stap staat er SOM - SOM. Welke van die twee kun je nog een keer splitsen?
- **Opdracht 5, hint 2.** Voor boom 1 splits je de linker SOM nog een keer in SOM - SOM.
- **Opdracht 6, hint 1.** In deze grammatica begint elke SOM met een CIJFER. Wat komt er dus links in de boom?
- **Opdracht 6, hint 2.** De eerste stap is SOM → CIJFER * SOM. Maak daarna de rechter SOM af.
- **Opdracht 7, hint 1.** Zoek in de uitvoer het woord `Mult`. Welke BinOp staat binnen de andere?
