# Werkblad B4.2: Woorden maken met een grammatica: afleiden en ontleedbomen

Naam: ............................................  Klas: ..............

De regels van de **Rekentaal** (startsymbool SOM):

```text
SOM    → TERM | TERM + SOM
TERM   → CIJFER | CIJFER * TERM
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

> **Zo werkt het.** In een afleiding vervang je in elke stap het meest linkse hoofdletterwoord. In een ontleedboom staan de terminals onderaan: de bladeren. Lees je de bladeren van links naar rechts, dan krijg je het woord.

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

Dit is de boom van een woord. Wat ingesprongen staat, hangt onder het symbool erboven.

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

**b.** Welk stuk hangt het diepst in de boom? ..................

**c.** Wat is de uitkomst van het woord? ........

## Opdracht 3: kun je een boom maken?

Probeer van elk woord een boom te maken met de regels van de Rekentaal. Lukt het niet, schrijf dan op waar het vastloopt.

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

**c.** Ruil met je buur. Controleer zijn of haar afleiding: is in elke stap het meest linkse hoofdletterwoord vervangen?

**d.** Wat is de uitkomst van het woord van je buur? ........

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

**b.** Welk stuk hangt het diepst, en wat is dan de uitkomst? ..................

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

Welk stuk hangt het diepst? Klopt dat met je boom uit opdracht 1? ..................

**b.** Wat verwacht je dat er gebeurt als je `4**5` en `*4+5` elk apart in de shell typt? Typ ze daarna en schrijf op wat er gebeurt.

Verwachting: ..................  Uitkomst: ..................

**c.** `4**5` hoort niet bij de Rekentaal. Wat zegt dat over de taal van Python?

..................................................................................
