# Werkblad B4.3: Syntaxdiagrammen en BNF

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Afspraken voor diagrammen en BNF:

- Een **ovaal** (in tekst: `( x )`) is een terminal. Een **rechthoek** (in tekst: `[ x ]`) is een nonterminal.
- In BNF staat een nonterminal tussen punthaken, `<naam>`, een terminal tussen aanhalingstekens, `"x"`, en `::=` betekent "bestaat uit". Een streepje `|` betekent "of".
- `*` achter iets betekent: nul of meer keer. `+` betekent: één of meer keer. Dat is in een diagram een lus (bij `*` met een omweg erboven om het over te slaan).

De minitaal van de les (een stukje van een toekenning in Python). Een letter is a tot en met z, een cijfer is 0 tot en met 9, een niet_nul is 1 tot en met 9. Er komen geen spaties in voor.

```text
<toekenning> ::= <naam> "=" <getal>
<naam>       ::= <letter> <letter>*
<getal>      ::= "0" | <niet_nul> <cijfer>*
```

## Opdracht 1: samen woorden controleren

Is het een woord van de minitaal? Schrijf ja of nee en zeg bij nee welk stuk niet klopt.

| woord | ja of nee | waarom |
| --- | --- | --- |
| ab=42 | | |
| a1=5 | | |
| x=007 | | |
| x=0 | | |
| =5 | | |
| abc=100 | | |

## Opdracht 2: een diagram lezen (begin hier als opdracht 1 lastig was)

Dit diagram heeft één rechthoek en één ovaal. Je volgt de pijlen van links naar rechts. De lus loopt van rechts naar links terug.

```text
          ┌────────── ( , ) ◀──────────┐
          │                            │
  ──▶─────┴────▶ [ cijfer ] ────▶──────┴────▶
```

Welke van deze woorden kun je maken? Zet een kruisje bij de goede.

| woord | kan | kan niet |
| --- | --- | --- |
| 7 | | |
| 7,7 | | |
| 7, | | |
| ,7,7 | | |
| 7,7,7,7 | | |

## Opdracht 3: van BNF naar diagram

Teken (op papier) het diagram bij elke regel. Gebruik ovalen en rechthoeken en zet pijlen in de goede richting.

**a.** `<plek> ::= <letter> <cijfer> <cijfer>`

**b.** `<groet> ::= "hoi" | "hallo" | "hey"`

**c.** `<getal> ::= "0" | <niet_nul> <cijfer>*` (vwo: alleen deze; havo: alle drie)

## Opdracht 4: van diagram naar BNF

**a.** Schrijf de BNF van het diagram uit opdracht 2. Je mag een lus schrijven met een regel die zichzelf noemt, of met `*`.

**b.** Schrijf de BNF van dit diagram:

```text
          ┌─▶ ( ja ) ───┐
  ──▶─────┤             ├────▶
          └─▶ ( nee ) ──┘
```

## Opdracht 5: de naam uitbreiden (havo)

In Python mag een naam ook cijfers bevatten, zoals `a1`, zolang hij maar met een letter begint.

**a.** Schrijf de regel voor `<naam>` opnieuw, zodat na de eerste letter letters en cijfers in elke volgorde mogen. Gebruik `*` en `|`.

**b.** Welke van deze toekenningen zijn woorden van je nieuwe minitaal? `a1=5`, `1a=5`, `ab12=0`.

## Opdracht 6: haakjes (vwo)

Een taal voor sommen met haakjes. Een cijfer is 0 tot en met 9.

```text
<expr> ::= <cijfer> | "(" <expr> "+" <expr> ")"
```

**a.** Welke woorden horen erbij? `(1+2)`, `(1+2+3)`, `((1+2)+3)`, `1+2`, `(1+(2+3))`.

**b.** Teken het diagram van `<expr>`. Wat valt op aan het diagram?

**c.** Kun je deze taal ook beschrijven met alleen lussen (`*` en `+`), zonder dat `<expr>` zichzelf noemt? Leg uit waarom wel of niet. Denk aan de haakjes.

## Opdracht 7: Python zelf testen (extra of huiswerk, computer nodig)

**a.** Typ in Thonny (of de Python-omgeving van school) deze regels, één voor één: `x=007`, `a1=5`, `x=0`, `ab=42`. Welke geven een SyntaxError? Past dat bij de regels van de minitaal?

**b.** Waar is de taal van Python groter dan de minitaal? Noem twee verschillen die je bij opdracht 5 of 7a hebt gezien.

**c.** Zoek in de documentatie van Python (docs.python.org, bij "Lexical analysis", het stukje "Integer literals") de echte regel voor `decinteger`. Welk teken staat in die regel dat in onze versie ontbreekt?
