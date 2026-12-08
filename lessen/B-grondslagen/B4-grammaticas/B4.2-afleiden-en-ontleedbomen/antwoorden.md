# Antwoorden B4.2: Afleiden en ontleedbomen

De afleidingen, bomen en de aantallen bomen zijn nagelopen met een programma dat de regels toepast en alle bomen van een woord zoekt. Python is gecontroleerd met 3.13.

## Opdracht 1

**a.** (T1) Woord 3\*2+4, acht stappen.

| stap | regel die ik gebruik | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | SOM |
| 1 | SOM → TERM + SOM | TERM + SOM |
| 2 | TERM → CIJFER * TERM | CIJFER * TERM + SOM |
| 3 | CIJFER → 3 | 3 * TERM + SOM |
| 4 | TERM → CIJFER | 3 * CIJFER + SOM |
| 5 | CIJFER → 2 | 3 * 2 + SOM |
| 6 | SOM → TERM | 3 * 2 + TERM |
| 7 | TERM → CIJFER | 3 * 2 + CIJFER |
| 8 | CIJFER → 4 | 3 * 2 + 4 |

**b.** (T1)

```text
SOM
├─ TERM
│  ├─ CIJFER
│  │  └─ 3
│  ├─ *
│  └─ TERM
│     └─ CIJFER
│        └─ 2
├─ +
└─ SOM
   └─ TERM
      └─ CIJFER
         └─ 4
```

**c.** (T1) 3 \* 2 wordt eerst uitgerekend (dat stuk hangt onder een eigen TERM): 6. Daarna + 4: 10. Veelgemaakte fout: 2 + 4 als eerste nemen; dat geeft 18. In de boom zitten 2 en 4 in verschillende takken en 3 \* 2 hangt dieper.

## Opdracht 2

**a.** (T1) Woord 5\*6, vijf stappen.

| stap | regel | wat er nu staat |
| --- | --- | --- |
| 0 | (begin) | SOM |
| 1 | SOM → TERM | TERM |
| 2 | TERM → CIJFER * TERM | CIJFER * TERM |
| 3 | CIJFER → 5 | 5 * TERM |
| 4 | TERM → CIJFER | 5 * CIJFER |
| 5 | CIJFER → 6 | 5 * 6 |

**b.** (T1)

```text
SOM
└─ TERM
   ├─ CIJFER
   │  └─ 5
   ├─ *
   └─ TERM
      └─ CIJFER
         └─ 6
```

Er hangt geen tweede SOM in, want SOM → TERM gebruikt geen plusteken: er is dan maar één TERM.

## Opdracht 3

**a.** (T1) 6+2\*3.

**b.** (T1) Het stuk 2 \* 3 (de onderste TERM met drie kinderen). Dat wordt eerst uitgerekend.

**c.** (T1) 2 \* 3 = 6, dan 6 + 6 = 12. Wie links naar rechts rekent, krijgt (6 + 2) \* 3 = 24: fout.

## Opdracht 4

(T2)

| woord | boom? | waarom niet / opmerking |
| --- | --- | --- |
| 4\*5\*6 | ja | TERM → CIJFER * TERM, twee keer |
| \*4+5 | nee | Elke SOM en elke TERM begint met een CIJFER, dus niet met een sterretje |
| 4+5+6 | ja | SOM → TERM + SOM, twee keer |
| 4\*\*5 | nee | Na een sterretje moet een TERM komen, en die begint met een cijfer |
| 45 | nee | Er is geen regel die twee cijfers achter elkaar maakt; tussen cijfers moet een teken staan |

## Opdracht 5 (havo)

(T2) Open. Controleer: (1) elke stap van de afleiding gebruikt één regel, op het meest linkse hoofdletterwoord, (2) de bladeren van de boom geven van links naar rechts het woord, (3) de uitkomst klopt: het stuk met \* rekent eerst. Een voorbeeld: 2+3\*4 geeft 14 (de boom staat in de les). Veelgemaakte fouten: een stap overslaan, twee symbolen in één stap vervangen, vergeten dat na \* een TERM komt.

## Opdracht 6 (vwo)

**a.** (I) De twee bomen van 8-3-2 met `SOM → SOM - SOM | CIJFER`:

```text
Boom 1 (8-3 eerst)           Boom 2 (3-2 eerst)
SOM                          SOM
├─ SOM                       ├─ SOM
│  ├─ SOM                    │  └─ CIJFER
│  │  └─ CIJFER              │     └─ 8
│  │     └─ 8                ├─ -
│  ├─ -                      └─ SOM
│  └─ SOM                       ├─ SOM
│     └─ CIJFER                 │  └─ CIJFER
│        └─ 3                   │     └─ 3
├─ -                            ├─ -
└─ SOM                          └─ SOM
   └─ CIJFER                       └─ CIJFER
      └─ 2                            └─ 2
```

**b.** (T2) Boom 1: (8 - 3) - 2 = 3. Boom 2: 8 - (3 - 2) = 7.

**c.** (I) Een woord met twee bomen heeft twee betekenissen, en de computer weet niet welke jij bedoelt. Bij 8-3-2 is de uitkomst 3 of 7, afhankelijk van de boom. Een grammatica voor een programmeertaal moet dat voorkomen.

## Opdracht 7 (extra, vwo)

**a.** (T2) Met de platte grammatica heeft 3\*4+5 één boom:

```text
SOM
├─ CIJFER
│  └─ 3
├─ *
└─ SOM
   ├─ CIJFER
   │  └─ 4
   ├─ +
   └─ SOM
      └─ CIJFER
         └─ 5
```

**b.** (I) In deze boom wordt 4 + 5 eerst uitgerekend (het diepste stuk met een operator), daarna 3 \* 9 = 27. Met de Rekentaal wordt 3 \* 4 eerst uitgerekend: 12 + 5 = 17. Dat zijn verschillende uitkomsten.

**c.** (I) De woorden zijn gelijk, de structuur niet. De boom bepaalt de betekenis. De platte grammatica kent geen voorrang van maal boven plus; de Rekentaal doet dat met de extra regel voor TERM. (Gecontroleerd: beide grammatica's maken dezelfde woorden tot en met zeven terminals.)

## Opdracht 8

**a.** (T2) Python geeft `Expression(body=BinOp(left=BinOp(left=Constant(value=3), op=Mult(), right=Constant(value=2)), op=Add(), right=Constant(value=4)))`, verdeeld over regels met inspringing. Het diepste stuk is het product 3 \* 2; dat klopt met de boom uit opdracht 1.

**b.** (I) `4**5` geeft 1024: het is een machtsverheffing. `*4+5` geeft een SyntaxError (`invalid syntax`). `4**5` staat niet in de Rekentaal (de regels hebben geen `**`), maar wel in Python. De taal van Python is dus groter dan de Rekentaal; ze heeft meer regels.

## Exit-ticket

1. (T1) Doel 1. 2\*3 afleiden: SOM ⇒ TERM ⇒ CIJFER \* TERM ⇒ 2 \* TERM ⇒ 2 \* CIJFER ⇒ 2\*3 (vijf stappen). Veelgemaakte fouten: stappen overslaan, of twee regels in één stap.
2. (T1) Doel 2. Boom van 2+3: SOM met drie kinderen TERM, + en SOM; TERM → CIJFER → 2; SOM → TERM → CIJFER → 3. Zes regeltoepassingen. Veelgemaakte fouten: de strings van de afleiding in een rij tekenen, of de bladeren niet van links naar rechts zetten.
3. (T2) Doel 3. Nee. Na de plus moet een SOM komen, en die begint met een CIJFER. Er is niets, dus geen boom. Python geeft hier een SyntaxError. Veelgemaakte fout: "ja", of "nee" zonder reden.

## Controlemomenten in de les

| Moment | Goed | Fout betekent |
| --- | --- | --- |
| Voorkennis (slide 2) | C (+) | A, B: hoofdletters zien als belangrijk, niet als "nog te vervangen"; D: telt alles rechts |
| Controle 1 (slide 9) | A (`5 * TERM + SOM`) | B: vervangt een symbool dat er niet staat; C: vervangt iets aan het eind; D: drie stappen in één |
| Controle 2 (slide 11) | D (2 \* 5) | A: rekent van links naar rechts; B: pakt niet-buren; C: noemt de wortel |
| Controle 3 (slide 14) | A (`2+*3`) | B: denkt dat een enkel cijfer geen woord is; C, D: ziet de herhaling niet |
| Controle 4 (slide 15) | 3 \* 2, uitkomst 10 | 2 + 4, of 18: pakt twee getallen die in de boom geen buren zijn |
