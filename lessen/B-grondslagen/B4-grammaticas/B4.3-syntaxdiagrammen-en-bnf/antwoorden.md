# Antwoorden B4.3: Een grammatica opschrijven: syntaxdiagram en BNF

De woorden en de aantallen zijn nagelopen met een programma (reguliere expressies voor de minitaal en de decinteger, een eigen parser voor de haakjestaal), en `decinteger` is vergeleken met wat Python doet voor alle rijtjes cijfers tot lengte 4 (geen verschillen). Python is gecontroleerd met Python 3.15.

## Opdracht 1

**a.** (T1)

| woord | ja of nee | wat klopt er niet? |
| --- | --- | --- |
| ab=42 | ja | naam ab, =, getal 42 (niet_nul 4, cijfer 2) |
| a1=5 | nee | een naam bestaat hier alleen uit letters; 1 is geen letter |
| x=007 | nee | een getal is 0, of begint met een niet_nul; 007 begint met 0 maar heeft daarna meer cijfers |
| x=0 | ja | het getal 0 |
| =5 | nee | er is geen naam voor het gelijkteken |
| abc=100 | ja | naam abc, getal 100 (niet_nul 1, daarna cijfers 0 en 0) |

**b.** (T1) `<getal> ::= <cijfer>+` (of `<cijfer> <cijfer>*`). Een getal is dan één of meer cijfers, ook als het met een 0 begint. Dan horen `x=007`, `x=0` en `abc=100` er allemaal bij. Veelgemaakte fout: `"0"+` in plaats van `"0"` (`<getal> ::= "0"+ | <niet_nul> <cijfer>*`). Dat past bij 000, maar 007 wijst die regel nog steeds af.

## Opdracht 2

(T1)

| woord | kan | kan niet |
| --- | --- | --- |
| 7 | x | |
| 7,7 | x | |
| 7, | | x (na de komma moet weer een cijfer komen) |
| ,7,7 | | x (je begint bij een cijfer, niet bij de lus) |
| 7,7,7,7 | x | |

## Opdracht 3

**a.** (T1) Eén baan met drie rechthoeken achter elkaar: `[ letter ] ──▶ [ cijfer ] ──▶ [ cijfer ]`.

**b.** (T1) Drie banen onder elkaar met elk één ovaal: hoi, hallo, hey. Ze komen links samen en rechts weer uit.

```text
          ┌─▶ ( hoi ) ────┐
  ──▶─────┼─▶ ( hallo ) ──┼────▶
          └─▶ ( hey ) ────┘
```

**c.** (T2) Twee banen. Boven: een rechthoek `niet_nul`, daarna een rechthoek `cijfer` met een lus eronder en een omweg erboven (de ster). Onder: een ovaal `0`. Zie slide 13 van de les: daar staat dit diagram met de namen `nonzerodigit` en `digit`, en met een lus onder de nul (de plus). In onze minitaal is `"0"` precies één nul; in Python mogen het meer nullen zijn.

Veelgemaakte fouten: de omweg bij de ster vergeten (dan kan het getal 7 niet), pijlen in de verkeerde richting, een lus zonder pijl.

## Opdracht 4

**a.** (T2) Twee goede antwoorden:

```text
<lijst> ::= <cijfer> | <cijfer> "," <lijst>
<lijst> ::= <cijfer> ("," <cijfer>)*
```

Het tweede mag alleen als de leerling de haakjes uitlegt: de groep tussen haakjes herhaalt als geheel.

**b.** (T1) `<antwoord> ::= "ja" | "nee"`.

## Opdracht 5 (havo)

**a.** (T2) `<naam> ::= <letter> (<letter> | <cijfer>)*`.

**b.** (T1) `a1=5` ja, `1a=5` nee (begint met een cijfer), `ab12=0` ja.

## Opdracht 6 (vwo)

**a.** (T2) `(1+2)` ja. `(1+2+3)` nee (tussen de haakjes staat twee keer expr met precies één plus ertussen). `((1+2)+3)` ja. `1+2` nee (zonder haakjes is er alleen een cijfer). `(1+(2+3))` ja. Dit is nagelopen met een eigen parser.

**b.** (T2) Twee banen: boven een rechthoek `cijfer`, onder achter elkaar de ovalen en rechthoeken `( ( )`, `[ expr ]`, `( + )`, `[ expr ]`, `( ) )`. Er staat een rechthoek `expr` in het diagram van `expr` zelf. Er is geen lus: de herhaling zit in het diagram dat zichzelf aanroept.

**c.** (I) Nee. Haakjes moeten bij elkaar passen (evenveel openen als sluiten, en netjes in elkaar geschoven). Een lus kan een stuk herhalen, maar onthoudt niet hoe vaak, dus bij `((((1+2)+3)+4)+5)` kun je niet afdwingen dat er precies evenveel haakjes sluiten. Een regel die zichzelf noemt kan dat wel. (Dit is een voorproefje: of een eindige automaat dit kan, hoort bij B4.5.)

## Opdracht 7

**a.** (T1) Verwachting en uitkomst vergelijken. Alleen `x=007` (`leading zeros in decimal integer literals are not permitted; use an 0o prefix for octal integers`). `a1=5`, `x=0` en `ab=42` geven geen fout. De minitaal keurt `a1=5` wel af: Python staat meer toe.

**b.** (I) Twee van: cijfers in een naam (`a1`), spaties (`x = 5`), meer dan één nul (`00`), underscores in getallen (`1_000`).

**c.** (T2) De underscore `_`, hoogstens één achter elkaar. In de huidige documentatie staat `decinteger: nonzerodigit (["_"] digit)*`, met de nullen apart in `zerointeger: "0"+ (["_"] "0")*`. Een underscore tussen cijfers mag dus, zoals in 1_000. In Python 3.15 nagegaan: `1_000` en `0_0` zijn geldig.

**d.** (I) `<getal> ::= "0" | <niet_nul> (<cijfer> | "_" <cijfer>)*`. Na elke `_` komt zo altijd een cijfer. Daarom kunnen er nooit twee achter elkaar staan en staat er nooit een aan het eind.

## Exit-ticket

1. (T1) Doel 1. Je komt binnen bij `cijfer` (4), neemt de lus via de komma, `cijfer` (2), weer de lus via de komma, `cijfer` (9) en gaat naar buiten: 4,2,9.
2. (T2) Doel 2. `<lijst> ::= <cijfer> | <cijfer> "," <lijst>` (of met `*`). Veelgemaakte fouten: een regel zonder uitweg (`<lijst> ::= <cijfer> "," <lijst>`, zonder `| <cijfer>`), of de komma vergeten.
3. (T2) Doel 3. Nee. De regel: een decinteger is een niet-nul cijfer gevolgd door nul of meer cijfers, of alleen nullen. 0042 begint met een nul, maar daarna staat een cijfer dat geen nul is. Python geeft hier een SyntaxError. Veelgemaakte fouten: "ja" (omdat het cijfers zijn) of "nee" zonder reden.

## Controlemomenten in de les

| Moment | Goed | Fout betekent |
| --- | --- | --- |
| Voorkennis (slide 2) | B (het woord) | C: noemt de wortel; D: noemt de knopen; A: verwart boom met afleiding |
| Controle 1 (slide 8) | A (3,4,5) | B: ziet niet dat na de komma weer een cijfer moet komen; C: begint met de lus; D: ziet de komma over het hoofd |
| Controle 2 (slide 11) | C (aab) | A: zet b in het midden; B: begint met b, maar x is dan af; D: denkt dat b herhaald mag worden |
| Controle 3 (slide 14) | D (007) | A: denkt dat getallen niet op nul eindigen; B: vergeet de plus (één nul mag); C: ziet 000 niet als "een of meer nullen" |
| Controle 4 (slide 15) | ja, nee, nee, ja | a1=5 ja: vergeet dat de naam alleen letters heeft; x=007 ja: vergeet de regel voor niet_nul |
