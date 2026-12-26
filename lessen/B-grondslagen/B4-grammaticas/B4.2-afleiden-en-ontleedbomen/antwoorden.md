# Antwoorden B4.2: Woorden maken met een grammatica: afleiden en ontleedbomen

De afleidingen, bomen en de aantallen bomen zijn nagelopen met een programma dat de regels toepast en alle bomen van een woord zoekt. Python is gecontroleerd met Python 3.15.

## Opdracht 1

**a.** (T1)

| stap | regel die je gebruikt | wat er nu staat |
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

**c.** (T1) 3 \* 2: dat stuk hangt onder een eigen TERM.

**d.** (T1) 3 \* 2 = 6, en 6 + 4 = 10. Veelgemaakte fout: 2 + 4 als eerste nemen; dat geeft 18. In de boom zitten 2 en 4 in verschillende takken. 3 \* 2 hangt onder de TERM links van de plus en moet dus eerst klaar zijn.

## Opdracht 2

**a.** (T1) 6+2\*3.

**b.** (T1) 2 \* 3 (de onderste TERM met drie symbolen eronder). Dat reken je eerst uit.

**c.** (T1) 2 \* 3 = 6, dan 6 + 6 = 12. Wie links naar rechts rekent, krijgt (6 + 2) \* 3 = 24: fout.

## Opdracht 3

(T2)

| woord | boom: ja of nee? | waar loopt het vast? |
| --- | --- | --- |
| 4\*5\*6 | ja | – (TERM → CIJFER * TERM, twee keer) |
| \*4+5 | nee | Elke SOM en elke TERM begint met een CIJFER, dus niet met een sterretje |
| 4+5+6 | ja | – (SOM → TERM + SOM, twee keer) |
| 4\*\*5 | nee | Na een sterretje moet een TERM komen, en die begint met een cijfer |
| 45 | nee | Er is geen regel die twee cijfers achter elkaar maakt; tussen cijfers moet een teken staan |

## Opdracht 4 (havo)

**a tot en met d.** (T2) Eigen antwoord. Controleer: (1) elke stap gebruikt één regel, op het meest linkse hoofdletterwoord, (2) de bladeren geven van links naar rechts het woord, (3) de uitkomst klopt: het stuk met \* reken je eerst uit. Voorbeeld: 2+3\*4 geeft 14. Veelgemaakte fouten: een stap overslaan, twee symbolen in één stap vervangen, vergeten dat na \* een TERM komt.

## Opdracht 5 (vwo)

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

**b.** (T2) Boom 1: (8 - 3) - 2 = 3. Boom 2: 8 - (3 - 2) = 7. De volgorde van de bomen mag andersom.

**c.** (I) Een woord met twee bomen heeft twee betekenissen, en de computer weet niet welke jij bedoelt. Bij 8-3-2 is de uitkomst 3 of 7, afhankelijk van de boom. Een grammatica voor een programmeertaal moet dat voorkomen.

## Opdracht 6 (extra)

**a.** (T2) Met deze grammatica heeft 3\*4+5 één boom:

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

**b.** (I) 4 + 5 reken je als eerste uit: het hangt onder de SOM na het sterretje. Dan is de uitkomst 3 \* 9 = 27.

**c.** (T1) 3 \* 4 = 12, en 12 + 5 = 17.

**d.** (I) De woorden zijn gelijk, de structuur niet, en de boom bepaalt de betekenis. Deze grammatica kent geen voorrang van maal boven plus; de Rekentaal regelt dat met de regel voor TERM. (Gecontroleerd: beide grammatica's maken dezelfde woorden tot en met zeven terminals.)

## Opdracht 7 (extra)

**a.** (T2) Python geeft `Expression(body=BinOp(left=BinOp(left=Constant(value=3), op=Mult(), right=Constant(value=2)), op=Add(), right=Constant(value=4)))`, verdeeld over regels met inspringing. Je rekent eerst 3 \* 2; dat klopt met de boom uit opdracht 1.

**b.** (T1) Veel leerlingen verwachten bij `4**5` een SyntaxError, omdat de Rekentaal geen `**` kent. `4**5` geeft 1024: dat is 4 tot de macht 5. `*4+5` geeft een SyntaxError. De tekst van de melding verschilt per Python-versie.

**c.** (I) De taal van Python is groter dan de Rekentaal: ze heeft meer regels, zoals een regel voor `**`.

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
