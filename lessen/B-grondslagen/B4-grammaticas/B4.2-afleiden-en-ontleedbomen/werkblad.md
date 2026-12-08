# Werkblad B4.2: Afleiden en ontleedbomen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De regels van de **Rekentaal** (startsymbool SOM):

```text
SOM    → TERM | TERM + SOM
TERM   → CIJFER | CIJFER * TERM
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

Afspraak: in een afleiding vervang je in elke stap het meest linkse hoofdletterwoord. Je schrijft elke stap met een dubbele pijl ⇒. In een boom staan de terminals onderaan (de bladeren). Lees je ze van links naar rechts, dan krijg je het woord.

## Opdracht 1: samen afleiden en tekenen

**a.** Leid het woord **3\*2+4** af. De eerste drie stappen staan er al. Er zijn in totaal acht stappen.

| stap | regel die ik gebruik | wat er nu staat |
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

**b.** Teken de ontleedboom van 3\*2+4. Begin met SOM bovenaan. Bij elke stap uit de tabel hang je kinderen onder één knoop.

**c.** Welk stuk van het woord wordt als eerste uitgerekend? Wat is de uitkomst?

## Opdracht 2: een korter woord (begin hier als opdracht 1 lastig was)

**a.** Leid **5\*6** af. Je hebt vijf stappen nodig. Maak zelf een tabel: stap, regel, wat er nu staat.

**b.** Teken de ontleedboom van 5\*6. Er komt geen plusteken in voor. Waarom hangt er geen tweede SOM in de boom?

## Opdracht 3: een boom lezen

Hieronder staat de boom van een woord. Elke regel is een knoop; wat ingesprongen staat, hangt eronder.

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

**a.** Welk woord staat in de bladeren, van boven naar beneden gelezen?

**b.** Welk stuk hangt het diepst in de boom? Wordt dat eerst of laatst uitgerekend?

**c.** Wat is de uitkomst van het woord?

## Opdracht 4: ontleden

Probeer van elk woord een boom te maken met de regels van de Rekentaal. Schrijf op: boom ja of nee, en bij nee: bij welk teken loopt het vast?

| woord | boom? | waarom niet / opmerking |
| --- | --- | --- |
| 4\*5\*6 | | |
| \*4+5 | | |
| 4+5+6 | | |
| 4\*\*5 | | |
| 45 | | |

## Opdracht 5: eigen woord (havo)

**a.** Bedenk een woord van de Rekentaal met drie cijfers, één plusteken en één sterretje. Het woord mag niet gelijk zijn aan 3\*2+4.

**b.** Leid het af en teken de boom op een los blad.

**c.** Ruil met je buur en controleer de afleiding: staat in elke stap het meest linkse hoofdletterwoord? Wat is de uitkomst?

## Opdracht 6: twee bomen voor één woord (vwo)

Een andere grammatica, met aftrekken:

```text
SOM    → SOM - SOM | CIJFER
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** Teken twee verschillende ontleedbomen voor het woord **8-3-2**.

**b.** Lees van beide bomen af welk stuk als eerste wordt uitgerekend en bereken de uitkomst.

**c.** Zo'n grammatica heet dubbelzinnig. Leg in twee zinnen uit waarom dat voor een computer een probleem is.

## Opdracht 7: dezelfde woorden, een andere grammatica (extra, vwo)

De platte grammatica uit B4.1 (opdracht 4) was:

```text
SOM    → CIJFER | CIJFER + SOM | CIJFER * SOM
CIJFER → 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
```

**a.** Teken de boom van **3\*4+5** met deze platte grammatica.

**b.** Lees uit je boom af welk stuk als eerste wordt uitgerekend en wat de uitkomst dan is. Vergelijk met de uitkomst van het woord met de Rekentaal.

**c.** Beide grammatica's maken precies dezelfde woorden. Wat is dan toch het verschil?

## Opdracht 8: Python bouwt een boom (extra of huiswerk, computer nodig)

**a.** Typ in Thonny (of de Python-omgeving van school):

```python
import ast
print(ast.dump(ast.parse("3*2+4", mode="eval"), indent=2))
```

Welk stuk hangt het diepst? Klopt dat met jouw boom uit opdracht 1?

**b.** Typ `4**5` en `*4+5` ieder apart in de shell. Wat gebeurt er? Staat `4**5` ook in de Rekentaal? Wat betekent dat voor de taal van Python?
