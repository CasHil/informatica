# Werkblad B4.3: Een grammatica opschrijven: syntaxdiagram en BNF

Naam: ............................................  Klas: ..............

> **Zo lees je diagrammen en BNF.**
>
> - Een **ovaal** is een terminal, een **rechthoek** een nonterminal. Op dit werkblad staat een ovaal als `( x )` en een rechthoek als `[ x ]`.
> - In BNF staat een nonterminal tussen punthaken, `<naam>`, en een terminal tussen aanhalingstekens, `"x"`. `::=` betekent "bestaat uit" en `|` betekent "of".
> - `*` achter iets betekent: nul of meer keer. `+` betekent: één of meer keer. In een diagram is dat een lus; bij `*` loopt er ook een weg omheen.

Dit is de minitaal van de les, een stukje van een toekenning in Python. Een letter is a tot en met z, een cijfer 0 tot en met 9, een niet_nul 1 tot en met 9. Er staan geen spaties in.

```text
<toekenning> ::= <naam> "=" <getal>
<naam>       ::= <letter> <letter>*
<getal>      ::= "0" | <niet_nul> <cijfer>*
```

## Opdracht 1: hoort het bij de minitaal?

**a.** Schrijf ja of nee. Schrijf bij nee welk stuk niet klopt.

| woord | ja of nee | wat klopt er niet? |
| --- | --- | --- |
| ab=42 | | |
| a1=5 | | |
| x=007 | | |
| x=0 | | |
| =5 | | |
| abc=100 | | |

**b.** Pas één regel van de minitaal aan, zodat `x=007` wel bij de taal hoort. Schrijf de nieuwe regel op.

..................................................................................

## Opdracht 2: lees het diagram

Vond je opdracht 1 lastig? Begin dan hier.

Je volgt de pijlen van links naar rechts. De lus bovenaan loopt van rechts terug naar links.

```text
          ┌────────── ( , ) ◀──────────┐
          │                            │
  ──▶─────┴────▶ [ cijfer ] ────▶──────┴────▶
```

Kun je dit woord met het diagram maken? Zet een kruisje.

| woord | kan | kan niet |
| --- | --- | --- |
| 7 | | |
| 7,7 | | |
| 7, | | |
| ,7,7 | | |
| 7,7,7,7 | | |

## Opdracht 3: teken het diagram

Teken op de achterkant het diagram bij elke regel. Gebruik ovalen en rechthoeken, en zet pijlen in de goede richting. Havo maakt a, b en c; vwo alleen c.

**a.** `<plek> ::= <letter> <cijfer> <cijfer>`

**b.** `<groet> ::= "hoi" | "hallo" | "hey"`

**c.** `<getal> ::= "0" | <niet_nul> <cijfer>*`

## Opdracht 4: schrijf de BNF

**a.** Schrijf de BNF van het diagram uit opdracht 2. Je mag een regel gebruiken die zichzelf noemt, of `*`.

..................................................................................

**b.** Schrijf de BNF van dit diagram.

```text
          ┌─▶ ( ja ) ───┐
  ──▶─────┤             ├────▶
          └─▶ ( nee ) ──┘
```

..................................................................................

## Opdracht 5: cijfers in een naam (havo)

In Python mag een naam ook cijfers bevatten, zoals `a1`, als hij maar met een letter begint.

**a.** Schrijf de regel voor `<naam>` opnieuw, zodat na de eerste letter letters en cijfers in elke volgorde mogen. Gebruik `*` en `|`. Met haakjes maak je een groep: `("a" | "b")*` is een rij van a's en b's in elke volgorde.

..................................................................................

**b.** Welke van deze toekenningen horen bij je nieuwe minitaal: `a1=5`, `1a=5`, `ab12=0`?

..................................................................................

## Opdracht 6: haakjes (vwo)

Een taal voor sommen met haakjes. Een cijfer is 0 tot en met 9.

```text
<expr> ::= <cijfer> | "(" <expr> "+" <expr> ")"
```

**a.** Welke van deze woorden horen bij de taal: `(1+2)`, `(1+2+3)`, `((1+2)+3)`, `1+2`, `(1+(2+3))`?

..................................................................................

**b.** Teken op de achterkant het diagram van `<expr>`. Wat valt op aan het diagram?

..................................................................................

**c.** Kun je deze taal ook beschrijven met alleen `*` en `+`, zonder dat `<expr>` zichzelf noemt? Leg uit waarom wel of niet. Denk aan de haakjes.

..................................................................................

## Opdracht 7: test Python zelf (extra)

Hiervoor heb je een computer met Python nodig, bijvoorbeeld Thonny.

**a.** Welke van deze toekenningen geven volgens jou een SyntaxError: `x=007`, `a1=5`, `x=0`, `ab=42`? Typ ze daarna één voor één en schrijf op welke het echt zijn.

Verwachting: ..................  Uitkomst: ..................

**b.** Noem twee dingen die Python wel toestaat en de minitaal niet.

..................................................................................

**c.** Zoek op docs.python.org, bij "Lexical analysis" onder "Integer literals", de echte regel voor `decinteger`. Welk teken staat daarin dat in de regel van de les ontbreekt? ........
